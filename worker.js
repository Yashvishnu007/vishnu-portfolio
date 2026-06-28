// ============================================================
//  Deepak Portfolio — Cloudflare Worker (Email Backend)
//  FREE — No server needed, runs on Cloudflare's edge
//  Uses: SendGrid Free API (100 emails/day free)
//  Deploy: https://workers.cloudflare.com
// ============================================================

// ── CORS Headers ─────────────────────────────────────────────
const CORS_HEADERS = {
  "Access-Control-Allow-Origin" : "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type"                : "application/json",
};

// ── Main Handler ─────────────────────────────────────────────
export default {
  async fetch(request, env) {

    // Handle preflight (browser CORS check)
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Only allow POST to /send-email
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/send-email") {
      return handleSendEmail(request, env);
    }

    return new Response(
      JSON.stringify({ error: "Not found" }),
      { status: 404, headers: CORS_HEADERS }
    );
  },
};

// ── Send Email Handler ────────────────────────────────────────
async function handleSendEmail(request, env) {
  try {
    // Parse body
    const { name, email, message } = await request.json();

    // Validate fields
    if (!name || !email || !message) {
      return respond(400, { success: false, error: "All fields are required." });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return respond(400, { success: false, error: "Invalid email address." });
    }

    // ── SendGrid API call ─────────────────────────────────────
    // env.SENDGRID_API_KEY  → set in Cloudflare Worker Settings → Variables
    // env.YOUR_EMAIL        → your Gmail / receiving email
    const sgResponse = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method : "POST",
      headers: {
        "Authorization": `Bearer ${env.SENDGRID_API_KEY}`,
        "Content-Type" : "application/json",
      },
      body: JSON.stringify({
        personalizations: [{
          to: [{ email: env.YOUR_EMAIL, name: "Deepak" }],
        }],
        from   : { email: env.YOUR_EMAIL, name: "Portfolio Contact Form" },
        subject: `📩 New Message from ${name} — Portfolio`,
        content: [{
          type : "text/html",
          value: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;background:#0f0f17;color:#e8e8f0;border-radius:8px;overflow:hidden;">
              <div style="background:#e50914;padding:24px 32px;">
                <h1 style="margin:0;color:#fff;font-size:1.4rem;letter-spacing:1px;">📬 New Portfolio Contact</h1>
              </div>
              <div style="padding:32px;">
                <table style="width:100%;border-collapse:collapse;">
                  <tr>
                    <td style="padding:10px 0;color:#aaa;font-size:0.85rem;width:100px;">NAME</td>
                    <td style="padding:10px 0;color:#fff;font-weight:600;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;color:#aaa;font-size:0.85rem;">EMAIL</td>
                    <td style="padding:10px 0;"><a href="mailto:${email}" style="color:#e50914;">${email}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;color:#aaa;font-size:0.85rem;vertical-align:top;">MESSAGE</td>
                    <td style="padding:10px 0;color:#ccc;line-height:1.7;">${message.replace(/\n/g, "<br>")}</td>
                  </tr>
                </table>
                <div style="margin-top:24px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.8rem;color:#555;">
                  Sent from your Portfolio Contact Form via Cloudflare Worker
                </div>
              </div>
            </div>
          `,
        }],
        // Auto-reply to the person who contacted you
        reply_to: { email, name },
      }),
    });

    if (sgResponse.status === 202) {
      // Also send auto-reply to sender
      await sendAutoReply(name, email, message, env);
      return respond(200, { success: true, message: "Email sent successfully! 🎉" });
    } else {
      const errText = await sgResponse.text();
      console.error("SendGrid error:", errText);
      return respond(500, { success: false, error: "Email delivery failed." });
    }

  } catch (err) {
    console.error("Worker error:", err);
    return respond(500, { success: false, error: "Server error. Try again later." });
  }
}

// ── Auto-Reply to Sender ──────────────────────────────────────
async function sendAutoReply(name, email, message, env) {
  await fetch("https://api.sendgrid.com/v3/mail/send", {
    method : "POST",
    headers: {
      "Authorization": `Bearer ${env.SENDGRID_API_KEY}`,
      "Content-Type" : "application/json",
    },
    body: JSON.stringify({
      personalizations: [{
        to: [{ email, name }],
      }],
      from   : { email: env.YOUR_EMAIL, name: "Deepak" },
      subject: `Thanks for reaching out, ${name}! 👋`,
      content: [{
        type : "text/html",
        value: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;background:#0f0f17;color:#e8e8f0;border-radius:8px;overflow:hidden;">
            <div style="background:#e50914;padding:24px 32px;">
              <h1 style="margin:0;color:#fff;font-size:1.4rem;">Hi ${name}! 👋</h1>
            </div>
            <div style="padding:32px;">
              <p style="color:#ccc;line-height:1.8;">Thanks for contacting me through my portfolio! I've received your message and will get back to you within <strong style="color:#fff;">24–48 hours</strong>.</p>
              <p style="color:#ccc;line-height:1.8;margin-top:16px;">Your message:</p>
              <blockquote style="border-left:3px solid #e50914;margin:16px 0;padding:12px 16px;background:rgba(229,9,20,0.05);color:#aaa;font-style:italic;">
                ${message.replace(/\n/g, "<br>")}
              </blockquote>
              <p style="color:#ccc;line-height:1.8;margin-top:24px;">Looking forward to connecting!</p>
              <p style="color:#fff;font-weight:700;margin-top:8px;">— Deepak</p>
              <p style="color:#666;font-size:0.8rem;">Web Developer & Video Editor · Tamil Nadu, India</p>
            </div>
          </div>
        `,
      }],
    }),
  });
}

// ── Helper ────────────────────────────────────────────────────
function respond(status, body) {
  return new Response(JSON.stringify(body), { status, headers: CORS_HEADERS });
}
