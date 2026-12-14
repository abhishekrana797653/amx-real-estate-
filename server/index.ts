import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");
const PORT = Number(process.env.PORT || 4000);

interface SubmissionRecord {
  id: string;
  receivedAt: string;
  ip: string;
  subject: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  project?: string;
  position?: string;
  leadSource?: string;
  message?: string;
  attachments?: string[];
}

function readSubmissions(): SubmissionRecord[] {
  try {
    if (!fs.existsSync(SUBMISSIONS_FILE)) return [];
    const raw = fs.readFileSync(SUBMISSIONS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSubmission(record: SubmissionRecord): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const existing = readSubmissions();
  existing.push(record);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(existing, null, 2), "utf8");
}

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "gillco-group-api" });
});

app.get("/api/submissions", (_req, res) => {
  res.json({ count: readSubmissions().length, items: readSubmissions() });
});

app.post("/s2s/webhook", (req, res) => {
  const body = req.body ?? {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";

  if (!name || !email || !phone) {
    res.status(400).json({ error: "Name, email, and phone are required." });
    return;
  }

  const attachments = Array.isArray(body.emailAttachments)
    ? body.emailAttachments
        .map((a: { fileName?: unknown }) =>
          typeof a?.fileName === "string" ? a.fileName : ""
        )
        .filter(Boolean)
    : undefined;

  const record: SubmissionRecord = {
    id: `lead_${Date.now()}`,
    receivedAt: new Date().toISOString(),
    ip: req.ip || "127.0.0.1",
    subject:
      typeof body.subject === "string" ? body.subject : "Gillco Enquiry",
    name,
    email,
    phone,
    city: typeof body.city === "string" ? body.city : undefined,
    project: typeof body.project === "string" ? body.project : undefined,
    position: typeof body.position === "string" ? body.position : undefined,
    leadSource:
      typeof body.leadSource === "string" ? body.leadSource : "website",
    message:
      typeof body.message === "string"
        ? body.message
        : typeof body.body === "string"
          ? body.body
          : undefined,
    attachments,
  };

  saveSubmission(record);
  res.status(201).json({ ok: true, id: record.id });
});

// Serve built frontend in production
const distDir = path.join(ROOT_DIR, "dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Gillco Group API listening on http://localhost:${PORT}`);
});
