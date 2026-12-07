// Vercel serverless function: proxies chat requests to the Anthropic API.
// The API key stays on the server (set ANTHROPIC_KEY in Vercel > Settings > Environment Variables).

const MODEL = "claude-sonnet-4-5";
const MAX_TOKENS_CAP = 2000;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: { message: "Method not allowed" } });
  }

  const apiKey = process.env.ANTHROPIC_KEY;
  if (!apiKey) {
    return res
      .status(500)
      .json({ error: { message: "ANTHROPIC_KEY environment variable is not set" } });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return res.status(400).json({ error: { message: "messages array is required" } });
  }

  try {
    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        system: body.system,
        messages: body.messages,
        // Model and token limit are fixed on the server so the public endpoint
        // can't be used to run bigger or pricier requests on your credits.
        model: MODEL,
        max_tokens: Math.min(Number(body.max_tokens) || 1000, MAX_TOKENS_CAP),
      }),
    });

    const data = await anthropicRes.json();
    return res.status(anthropicRes.status).json(data);
  } catch (err) {
    console.error("Failed to reach Anthropic API", err);
    return res.status(502).json({ error: { message: "Failed to reach Anthropic API" } });
  }
};
