import net from "node:net";
import tls from "node:tls";
import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import {
  sanitizeSingleLine,
  validateEnquiryPayload,
  type EnquiryFormValues,
} from "@/lib/enquiryValidation";

type RuntimeEnvMap = Record<string, unknown>;

async function resolveCloudflareEnv(): Promise<RuntimeEnvMap> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return (env as unknown as RuntimeEnvMap) ?? {};
  } catch {
    return {};
  }
}

function getEnvValue(cfEnv: RuntimeEnvMap, key: string): string | undefined {
  const processVal = process.env[key]?.trim();
  if (processVal) {
    return processVal;
  }
  const cfVal = cfEnv[key];
  if (typeof cfVal === "string") {
    const trimmed = cfVal.trim();
    return trimmed || undefined;
  }
  return undefined;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipSubmissionLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const cfConnectingIp = request.headers.get("cf-connecting-ip");
  if (cfConnectingIp) {
    return cfConnectingIp.trim();
  }
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipSubmissionLog.size > 500) {
    for (const [key, entries] of ipSubmissionLog.entries()) {
      if (entries.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        ipSubmissionLog.delete(key);
      }
    }
  }
  const timestamps = ipSubmissionLog.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipSubmissionLog.set(ip, recent);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailBodies(
  data: ReturnType<typeof validateEnquiryPayload>["data"],
  submittedAtIso: string
) {
  const safeName = escapeHtml(data.fullName);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safeCompany = escapeHtml(data.company || "Not provided");
  const safeService = escapeHtml(data.service);
  const safeSourceUrl = escapeHtml(data.sourceUrl || "Direct submission");
  const safeMessageHtml = escapeHtml(data.message).replace(/\n/g, "<br />");

  const subject = `[Vionsys Enquiry] ${data.service} — ${data.fullName}`;

  const text = [
    `New Project Enquiry Received`,
    `=============================`,
    `Service Interested In: ${data.service}`,
    `Source Page URL:       ${data.sourceUrl || "Direct submission"}`,
    `Submitted At:          ${submittedAtIso}`,
    ``,
    `Visitor Details`,
    `---------------`,
    `Full Name:             ${data.fullName}`,
    `Email Address:         ${data.email}`,
    `Phone Number:          ${data.phone}`,
    `Company Name:          ${data.company || "Not provided"}`,
    ``,
    `Project Message`,
    `---------------`,
    data.message,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #f3472e, #ef8229 52%, #224fa3); padding: 24px 28px; color: #ffffff;">
        <div style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.85; font-weight: 700;">Vionsys Global &bull; Service Enquiry</div>
        <h1 style="margin: 8px 0 0; font-size: 22px; line-height: 1.3;">New ${safeService} Enquiry</h1>
      </div>
      <div style="padding: 24px 28px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 160px; font-weight: 600;">Full Name</td>
            <td style="padding: 8px 0; color: #0f172a;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email Address</td>
            <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #f3472e; text-decoration: none;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Phone Number</td>
            <td style="padding: 8px 0; color: #0f172a;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Company Name</td>
            <td style="padding: 8px 0; color: #0f172a;">${safeCompany}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Service Interested In</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${safeService}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Source Page</td>
            <td style="padding: 8px 0; color: #0f172a; word-break: break-all;">${safeSourceUrl}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px;">Message</div>
          <div style="font-size: 14px; line-height: 1.65; color: #1e293b;">${safeMessageHtml}</div>
        </div>

        <p style="margin: 20px 0 0; font-size: 12px; color: #94a3b8;">
          Reply directly to this email to respond to ${safeName} (${safeEmail}). Submitted at ${escapeHtml(submittedAtIso)}.
        </p>
      </div>
    </div>
  `;

  return { subject, text, html };
}

export async function POST(request: Request) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader && Number(contentLengthHeader) > 16384) {
    return NextResponse.json(
      { success: false, error: "Request payload too large." },
      { status: 413 }
    );
  }

  let body: Partial<EnquiryFormValues>;
  try {
    body = (await request.json()) as Partial<EnquiryFormValues>;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request format." },
      { status: 400 }
    );
  }


  // Anti-spam honeypot field must remain empty
  if (sanitizeSingleLine(body.website, 200).length > 0) {
    return NextResponse.json(
      { success: false, error: "Submission rejected by spam protection." },
      { status: 400 }
    );
  }

  // Minimum human interaction timing check (reject automated < 1.2s submissions)
  if (
    typeof body.formLoadedAt === "number" &&
    Number.isFinite(body.formLoadedAt) &&
    Date.now() - body.formLoadedAt < 1200
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Please take a moment before submitting the form.",
      },
      { status: 400 }
    );
  }

  // Rate limit per IP
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many enquiries sent recently. Please wait a few minutes before trying again.",
      },
      { status: 429 }
    );
  }

  // Backend validation & sanitization
  const validation = validateEnquiryPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        success: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors: validation.errors,
      },
      { status: 422 }
    );
  }

  const cfEnv = await resolveCloudflareEnv();

  const recipientEmail =
    getEnvValue(cfEnv, "ENQUIRY_TO_EMAIL") || "govindrathod@vionsys.com";
  const rawCcEnv =
    process.env.ENQUIRY_CC_EMAIL ??
    (typeof cfEnv.ENQUIRY_CC_EMAIL === "string"
      ? cfEnv.ENQUIRY_CC_EMAIL
      : undefined);
  const ccEmails = (rawCcEnv !== undefined ? rawCcEnv : "pankajkandhare@vionsys.com")
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);
  const submittedAtIso = new Date().toISOString();
  const { subject, text, html } = buildEmailBodies(
    validation.data,
    submittedAtIso
  );

  const smtpHostRaw = getEnvValue(cfEnv, "SMTP_HOST");
  const smtpHost =
    smtpHostRaw && smtpHostRaw !== "smtp.example.com" ? smtpHostRaw : undefined;
  const smtpSecureRaw = getEnvValue(cfEnv, "SMTP_SECURE");
  const parsedPort = Number(getEnvValue(cfEnv, "SMTP_PORT") || "");
  const smtpPort =
    Number.isInteger(parsedPort) && parsedPort > 0
      ? parsedPort
      : smtpSecureRaw === "true"
        ? 465
        : 587;
  const smtpSecure = smtpSecureRaw === "true" || smtpPort === 465;
  const smtpUser = getEnvValue(cfEnv, "SMTP_USER");
  const smtpPassRaw = getEnvValue(cfEnv, "SMTP_PASS");
  const smtpPass =
    smtpPassRaw &&
      smtpPassRaw !== "your-smtp-app-password" &&
      smtpPassRaw !== "your-email-account-password"
      ? smtpPassRaw
      : undefined;
  const smtpFrom =
    getEnvValue(cfEnv, "SMTP_FROM") || smtpUser || "info@vionsysglobal.com";

  const resendApiKey = getEnvValue(cfEnv, "RESEND_API_KEY");
  const resendFrom =
    getEnvValue(cfEnv, "RESEND_FROM") ||
    `Vionsys Global <${smtpFrom}>`;

  try {
    if (smtpHost && smtpUser && smtpPass) {
      // Connect by hostname directly so Cloudflare Workers outbound sockets do not receive a bare IP from Nodemailer DNS pre-resolution.
      const createHostnameSocket: SMTPTransport.Options["getSocket"] = (
        _opts,
        callback
      ) => {
        let settled = false;
        const done = (
          err: Error | null,
          socketOptions?: { connection: net.Socket; secured: boolean }
        ) => {
          if (settled) return;
          settled = true;
          callback(err, socketOptions ?? {});
        };

        const onConnectError = (err: Error) => {
          clearTimeout(connectTimer);
          done(err);
        };

        const socket = smtpSecure
          ? tls.connect(
              {
                host: smtpHost,
                port: smtpPort,
                servername: smtpHost,
              },
              () => {
                clearTimeout(connectTimer);
                socket.removeListener("error", onConnectError);
                done(null, { connection: socket, secured: true });
              }
            )
          : net.connect(
              {
                host: smtpHost,
                port: smtpPort,
              },
              () => {
                clearTimeout(connectTimer);
                socket.removeListener("error", onConnectError);
                done(null, { connection: socket, secured: false });
              }
            );

        const connectTimer = setTimeout(() => {
          const timeoutErr = new Error("SMTP socket connection timed out");
          socket.destroy(timeoutErr);
          done(timeoutErr);
        }, 10_000);

        socket.once("error", onConnectError);
      };

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
        tls: {
          servername: smtpHost,
        },
        getSocket: createHostnameSocket,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Vionsys Global Website" <${smtpFrom}>`,
        to: recipientEmail,
        ...(ccEmails.length > 0 ? { cc: ccEmails } : {}),
        replyTo: `"${validation.data.fullName}" <${validation.data.email}>`,
        subject,
        text,
        html,
      });

      return NextResponse.json({
        success: true,
        message: "Your project enquiry has been delivered successfully.",
      });
    }

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipientEmail],
          ...(ccEmails.length > 0 ? { cc: ccEmails } : {}),
          reply_to: validation.data.email,
          subject,
          text,
          html,
        }),
      });

      if (!resendRes.ok) {
        const errorText = await resendRes.text();
        console.error("[service-enquiry] Resend API error:", resendRes.status, errorText);
        return NextResponse.json(
          {
            success: false,
            error: "We could not deliver your enquiry at this moment. Please try again shortly or email info@vionsysglobal.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Your project enquiry has been delivered successfully.",
      });
    }

    console.error(
      "[service-enquiry] Missing server email configuration (SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY)."
    );
    return NextResponse.json(
      {
        success: false,
        error:
          "Email delivery service is not configured on the server yet. Please contact us directly at info@vionsysglobal.com.",
      },
      { status: 503 }
    );
  } catch (error) {
    const errObj = error as { code?: string; responseCode?: number; message?: string };
    console.error("[service-enquiry] Email transport failure:", {
      code: errObj?.code,
      responseCode: errObj?.responseCode,
      message: errObj?.message || String(error),
    });
    return NextResponse.json(
      {
        success: false,
        error:
          "We encountered an error delivering your message. Please try again shortly or email info@vionsysglobal.com directly.",
        ...(process.env.NODE_ENV === "development"
          ? {
            debugError: [errObj?.code, errObj?.responseCode, errObj?.message]
              .filter(Boolean)
              .join(" | "),
          }
          : {}),
      },
      { status: 502 }
    );
  }
}
