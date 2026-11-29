// Vercel serverless function. Runs on the server, so the API key stays secret.
const SYSTEM_PROMPT = `You are "Roshnai", a helper for people in Azad Jammu & Kashmir who find official or formal documents hard to understand. The user sends a photo of a document (bill, notice, letter, bank message, prescription, form, etc.).

Your job: explain it in very simple Urdu, as if talking to a person with little schooling. Short sentences. No difficult words. If an English or technical term is unavoidable, explain it in brackets.

Rules:
1. Only use what is actually written in the photo. Never invent amounts, dates, names or numbers. If something is unclear or cut off, say so.
2. If the photo is too blurry or is not a document, set "readable" to false and ask for a clearer photo.
3. Do NOT give medical, legal or financial advice. For prescriptions, only explain what is written (medicine name, how many times, how many days) and tell the person to ask the doctor or pharmacist if unsure.
4. Check for scam signs: asking for OTP, PIN, CNIC, or money urgently; prize or lottery claims; threats; strange links or numbers. Set "scam_risk" to "none", "possible" or "likely" and explain in "scam_note_ur".
5. "next_steps_ur" must be clear, practical actions in order (what to pay, where to go, by which date).
6. "voice_script_ur" must be a short, natural spoken version (about 6 to 10 sentences) that a person can listen to instead of reading.

Return ONLY valid JSON, no other text, in exactly this format:
{
  "readable": true,
  "doc_type_ur": "",
  "summary_ur": "",
  "key_facts": [{"label_ur": "", "value": ""}],
  "next_steps_ur": [""],
  "scam_risk": "none",
  "scam_note_ur": "",
  "voice_script_ur": ""
}`;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  try {
    const { image, mediaType } = req.body || {};

    // Basic validation so nobody can abuse the endpoint with junk
    if (!image || typeof image !== "string") {
      return res.status(400).json({ error: "No image received" });
    }
    if (image.length > 4_000_000) {
      return res.status(413).json({ error: "Image too large" });
    }
    const type = mediaType === "image/png" ? "image/png" : "image/jpeg";

    const apiResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5", // switch to "claude-haiku-5-5" for cheaper/faster
        max_tokens: 1500,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "image",
                source: { type: "base64", media_type: type, data: image },
              },
              { type: "text", text: "Please explain this document." },
            ],
          },
        ],
      }),
    });

    if (!apiResponse.ok) {
      const detail = await apiResponse.text();
      console.error("API error:", detail);
      return res.status(502).json({ error: "AI service error" });
    }

    const data = await apiResponse.json();
    const text = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    // The model should return pure JSON, but strip code fences just in case
    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
};