import express from "express";
import path from "node:path";
import fs from "node:fs";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "64kb" }));

function getDeliveryConfig() {
  const webhookUrl = (process.env.CONTACT_WEBHOOK_URL || "").trim();
  const resendKey = (process.env.RESEND_API_KEY || "").trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || "").trim();
  const fromEmail = (process.env.CONTACT_FROM_EMAIL || "").trim();

  if (webhookUrl && /^https:\/\//i.test(webhookUrl)) {
    return { configured: true, provider: "webhook", webhookUrl, resendKey, toEmail, fromEmail };
  }
  if (resendKey && toEmail && fromEmail) {
    return { configured: true, provider: "resend", webhookUrl, resendKey, toEmail, fromEmail };
  }
  return { configured: false, provider: null, webhookUrl, resendKey, toEmail, fromEmail };
}

app.get("/api/contact/status", (_req, res) => {
  const cfg = getDeliveryConfig();
  res.json({
    configured: cfg.configured,
    provider: cfg.provider,
  });
});

app.post("/api/contact", async (req, res) => {
  const body = req.body as { name?: unknown; email?: unknown; message?: unknown } | undefined;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    res.status(400).json({ error: "Please provide a valid name (2–100 characters)." });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }
  if (message.length < 10 || message.length > 3000) {
    res.status(400).json({ error: "Please enter a message between 10 and 3000 characters." });
    return;
  }

  const cfg = getDeliveryConfig();
  if (!cfg.configured) {
    res.status(503).json({
      delivered: false,
      message:
        "Submission is unavailable because no email or webhook relay is configured on the server yet. Please reach out using direct email or social links once configured.",
    });
    return;
  }

  try {
    if (cfg.provider === "webhook" && cfg.webhookUrl) {
      const forwardRes = await fetch(cfg.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "N4CK GL1CH Portfolio",
          name,
          email,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!forwardRes.ok) {
        throw new Error(`Webhook returned ${forwardRes.status}`);
      }
      res.status(200).json({
        delivered: true,
        message: "Message delivered. Thank you for reaching out.",
      });
      return;
    }

    if (cfg.provider === "resend" && cfg.resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cfg.resendKey}`,
        },
        body: JSON.stringify({
          from: cfg.fromEmail,
          to: [cfg.toEmail],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });
      if (!emailRes.ok) {
        throw new Error(`Resend returned ${emailRes.status}`);
      }
      res.status(200).json({
        delivered: true,
        message: "Message sent via email. Thank you for reaching out.",
      });
      return;
    }
  } catch (err) {
    console.error("Contact relay error:", err);
    res.status(502).json({
      delivered: false,
      error: "Message validation passed, but the upstream delivery service failed. Please try again later.",
    });
    return;
  }

  res.status(503).json({ delivered: false, message: "Delivery provider unavailable." });
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build output not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`N4CK GL1CH server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
