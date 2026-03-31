let latestOmega = {
  indicator: "Omega",
  signal: "neutral"
};

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

      latestOmega = {
        indicator: "Omega",
        signal: body.signal === "sell" ? "sell" : "buy"
      };

      return res.status(200).json({ ok: true, stored: latestOmega });
    } catch (err) {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
    }
  }

  if (req.method === "GET") {
    return res.status(200).json(latestOmega);
  }

  return res.status(405).json({ ok: false, error: "Method not allowed" });
}
