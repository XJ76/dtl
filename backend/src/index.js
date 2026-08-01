import "dotenv/config"
import express from "express"
import cors from "cors"
import nodemailer from "nodemailer"

const app = express()
const PORT = Number(process.env.PORT) || 4000
const JSON_LIMIT = "200kb"

function formatFields(obj) {
  if (obj === null || obj === undefined) return ""
  if (typeof obj !== "object") return String(obj)
  return Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`)
    .join("\n")
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST || "mail.dtlinternational.co.za"
  const port = Number(process.env.SMTP_PORT || 465)
  const secure =
    process.env.SMTP_SECURE === "true" || (process.env.SMTP_SECURE !== "false" && port === 465)

  return { host, port, secure }
}

function createTransporter() {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) {
    throw new Error("SMTP_USER and SMTP_PASS must be set")
  }
  const { host, port, secure } = getSmtpConfig()

  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: port === 587,
    auth: { user, pass },
  })
}

async function sendFormEmail({ subject, text, replyTo }) {
  const transporter = createTransporter()
  const to = process.env.MAIL_TO || process.env.SMTP_USER
  const from = process.env.MAIL_FROM || process.env.SMTP_USER

  await transporter.sendMail({
    from,
    to,
    replyTo: replyTo || undefined,
    subject,
    text,
  })
}

const allowedOrigins = process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()).filter(Boolean)
app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
)
app.use(express.json({ limit: JSON_LIMIT }))

app.get("/health", (_req, res) => {
  res.json({ ok: true })
})

app.post("/forms/contact-quick", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {}
    if (!name?.trim?.() || !email?.trim?.() || !subject?.trim?.() || !message?.trim?.()) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    await sendFormEmail({
      subject: `[DTL Website] Contact (home): ${subject}`,
      text: `${formatFields({ name, email, subject, message })}\n\n---\nSubmitted via homepage contact section`,
      replyTo: email,
    })
    return res.json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: "Could not send message" })
  }
})

app.post("/forms/contact", async (req, res) => {
  try {
    const b = req.body || {}
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      service,
      message,
    } = b

    if (!firstName?.trim?.() || !lastName?.trim?.() || !email?.trim?.() || !message?.trim?.()) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    await sendFormEmail({
      subject: `[DTL Website] Contact: ${firstName} ${lastName}`,
      text: `${formatFields({
        firstName,
        lastName,
        email,
        phone,
        company,
        service,
        message,
      })}\n\n---\nSubmitted via /contact`,
      replyTo: email,
    })
    return res.json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: "Could not send message" })
  }
})

app.post("/forms/quote", async (req, res) => {
  try {
    const { kind, data } = req.body || {}
    const allowed = new Set(["transport", "freight", "project", "warehousing"])
    if (!kind || !allowed.has(kind) || !data || typeof data !== "object") {
      return res.status(400).json({ error: "Invalid quote payload" })
    }

    const label = {
      transport: "Transport",
      freight: "Freight",
      project: "Project cargo",
      warehousing: "Warehousing",
    }[kind]

    await sendFormEmail({
      subject: `[DTL Website] Quote request (${label})`,
      text: `${formatFields({ kind, ...data })}\n\n---\nRaw JSON:\n${JSON.stringify(data, null, 2)}`,
      replyTo: data.email || undefined,
    })
    return res.json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: "Could not send quote request" })
  }
})

app.post("/forms/training", async (req, res) => {
  try {
    const b = req.body || {}
    const { programId, session, ...rest } = b
    if (!programId?.trim?.() || !session?.trim?.() || !rest.email?.trim?.()) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    await sendFormEmail({
      subject: `[DTL Website] Training registration: ${programId}`,
      text: `${formatFields({ programId, session, ...rest })}\n\n---\nRaw JSON:\n${JSON.stringify(b, null, 2)}`,
      replyTo: rest.email,
    })
    return res.json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: "Could not send registration" })
  }
})

app.listen(PORT, () => {
  console.log(`Forms API listening on http://localhost:${PORT}`)
})
