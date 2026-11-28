import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.resend_contact);

// ── Rate limiting ──────────────────────────────────
const RATE_LIMIT = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 3;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = RATE_LIMIT.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_WINDOW_MS) {
    RATE_LIMIT.set(ip, { count: 1, start: now });
    return false;
  }
  if (entry.count >= RATE_MAX) return true;
  entry.count++;
  RATE_LIMIT.set(ip, entry);
  return false;
}

// ── Échappement HTML ───────────────────────────────
function escapeHtml(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, error: "Trop de demandes. Réessayez dans quelques minutes." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const { name, email, message, phone, subject, lang } = body;
    const en = lang === "en";

    // Validation
    if (!name || typeof name !== "string" || name.trim().length < 2 || name.length > 200) {
      return NextResponse.json({ success: false, error: en ? "Please enter your name." : "Nom invalide." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ success: false, error: en ? "Invalid email address." : "Email invalide." }, { status: 400 });
    }
    if (!message || typeof message !== "string" || message.trim().length < 5 || message.length > 5000) {
      return NextResponse.json({ success: false, error: en ? "Please write a message (5 to 5,000 characters)." : "Message invalide (5 à 5000 caractères)." }, { status: 400 });
    }

    // Échappement
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br/>");
    const safePhone = typeof phone === "string" ? escapeHtml(phone.trim().slice(0, 30)) : "";
    const safeSubject = typeof subject === "string" ? escapeHtml(subject.trim().slice(0, 80)) : "";

    // Le SDK Resend ne lève pas d'exception en cas d'échec : il renvoie { data, error }
    const { error: sendError } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "smh.redirection@gmail.com",
      subject: `Message${en ? " (EN)" : ""} de ${safeName}${safeSubject ? ` : ${safeSubject}` : ""}`,
      html: `
        <p><strong>Nom:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        ${safePhone ? `<p><strong>Téléphone:</strong> ${safePhone}</p>` : ""}
        ${safeSubject ? `<p><strong>Objet:</strong> ${safeSubject}</p>` : ""}
        <p><strong>Langue du contact:</strong> ${en ? "Anglais" : "Français"}</p>
        <p><strong>Message:</strong><br/>${safeMessage}</p>
      `,
    });
    if (sendError) throw new Error(`Resend: ${sendError.message}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("api/contact error:", error);
    return NextResponse.json({ success: false, error: "Erreur serveur." }, { status: 500 });
  }
}