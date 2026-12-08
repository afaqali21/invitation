export interface RsvpEmailPayload {
  guestName: string;
  attending: "accept" | "decline";
  guestCount: number;
  message?: string;
  isUpdate?: boolean;
  timestamp?: string;
}

const DEFAULT_RECIPIENT = "syedafaqali80@gmail.com";
const DEFAULT_FROM = "Nikkah Invitation <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sends an RSVP notification email via Resend REST API (no extra dependencies).
 */
export async function sendRsvpEmail(
  payload: RsvpEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      "[RSVP Email] RESEND_API_KEY is not set. Skipping email notification to",
      process.env.RSVP_TO_EMAIL || DEFAULT_RECIPIENT
    );
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const toEmail = process.env.RSVP_TO_EMAIL || DEFAULT_RECIPIENT;
  const fromEmail = process.env.RSVP_FROM_EMAIL || DEFAULT_FROM;
  const statusLabel =
    payload.attending === "accept" ? "Joyfully Accepted" : "Regretfully Declined";
  const updateTag = payload.isUpdate ? " (Updated)" : "";
  const safeName = escapeHtml(payload.guestName);
  const safeMessage = payload.message ? escapeHtml(payload.message) : "—";
  const submittedAt = payload.timestamp || new Date().toISOString();

  const subject = `Nikkah RSVP${updateTag}: ${payload.guestName} — ${statusLabel}`;

  const html = `
    <div style="font-family: Georgia, serif; background-color: #FAF7F2; padding: 28px; color: #2C241E;">
      <div style="max-width: 520px; margin: 0 auto; background: #FFFDF8; border: 1px solid #DFC38A; border-radius: 16px; padding: 28px;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #8E671D;">
          Blessed Nikkah Invitation • RSVP
        </p>
        <h2 style="margin: 0 0 18px; font-size: 22px; color: #0F3D2E;">
          ${safeName}${updateTag}
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
          <tr>
            <td style="padding: 8px 0; color: #6D563B; width: 140px;"><strong>Response:</strong></td>
            <td style="padding: 8px 0; color: #0F3D2E;"><strong>${statusLabel}</strong></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6D563B;"><strong>Guests:</strong></td>
            <td style="padding: 8px 0;">${payload.attending === "accept" ? payload.guestCount : 0}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6D563B; vertical-align: top;"><strong>Message / Duas:</strong></td>
            <td style="padding: 8px 0;">${safeMessage}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6D563B;"><strong>Submitted:</strong></td>
            <td style="padding: 8px 0; font-size: 13px; color: #756251;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const text = [
    `Nikkah RSVP${updateTag}`,
    `Guest: ${payload.guestName}`,
    `Response: ${statusLabel}`,
    `Guests: ${payload.attending === "accept" ? payload.guestCount : 0}`,
    `Message / Duas: ${payload.message || "—"}`,
    `Submitted: ${submittedAt}`,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error("[RSVP Email] Resend API error:", response.status, errText);
    return { sent: false, reason: `Resend API ${response.status}` };
  }

  return { sent: true };
}
