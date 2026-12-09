import nodemailer from 'nodemailer';
import type { SanitizedBooking } from './sanitizer';
import { escapeHtml } from './sanitizer';

export class SmtpConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SmtpConfigurationError';
  }
}

export class SmtpDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SmtpDeliveryError';
  }
}

interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  salesEmail: string;
}

export function getSmtpConfigStatus(): { configured: boolean; missing: string[] } {
  const required = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SALES_EMAIL'] as const;
  const missing = required.filter((key) => {
    const val = process.env[key]?.trim();
    if (!val) return true;
    if (key === 'SMTP_PASS' && val === 'your-16-char-app-password') return true;
    if (key === 'SMTP_USER' && val === 'your-email@gmail.com') return true;
    return false;
  });
  return { configured: missing.length === 0, missing };
}

function loadSmtpConfig(): SmtpConfig {
  const status = getSmtpConfigStatus();
  if (!status.configured) {
    throw new SmtpConfigurationError(
      `SMTP service is not configured. Missing or placeholder environment variables: ${status.missing.join(', ')}.`
    );
  }

  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT!.trim());
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new SmtpConfigurationError('SMTP_PORT must be a valid TCP port number.');
  }

  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();
  const from = process.env.SMTP_FROM?.trim() || `"Mirage Residences Concierge" <${user}>`;
  const salesEmail = process.env.SALES_EMAIL!.trim();

  return { host, port, user, pass, from, salesEmail };
}

function buildSalesHtmlTemplate(booking: SanitizedBooking, referenceId: string): string {
  const safeName = escapeHtml(booking.fullName);
  const safeEmail = escapeHtml(booking.email);
  const safePhone = escapeHtml(booking.phone);
  const safeDate = escapeHtml(booking.preferredDate);
  const safeTime = escapeHtml(booking.preferredTime);
  const safePref = escapeHtml(booking.apartmentPreference);
  const safeMessage = booking.message
    ? escapeHtml(booking.message).replace(/\n/g, '<br />')
    : '<span style="color:#64748B;">No additional notes provided.</span>';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Private Viewing Request — Mirage Residences</title>
</head>
<body style="margin:0;padding:0;background-color:#F2F6FA;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F2F6FA;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#F8FAFD;border:1px solid #D4E0EC;">
          <tr>
            <td style="background-color:#0B1422;padding:32px 36px;border-bottom:2px solid #3B76AD;">
              <p style="margin:0;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#7CB2DE;">MIRAGE RESIDENCES · CORAL QUAY</p>
              <h1 style="margin:12px 0 0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:26px;line-height:1.25;color:#F8FAFD;">New Private Viewing Request</h1>
              <p style="margin:8px 0 0;font-size:12px;letter-spacing:1.5px;color:#94A3B8;">Reference ID: ${escapeHtml(referenceId)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 36px;">
              <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#334155;">
                A prospective resident has requested a private architectural presentation at the Mirage Residences Sales Gallery.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border-top:1px solid #D4E0EC;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;width:180px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Full Name</td>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:14px;color:#0F172A;font-weight:500;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Email</td>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:14px;color:#0F172A;">${safeEmail}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Telephone</td>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:14px;color:#0F172A;">${safePhone}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Preferred Date</td>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:14px;color:#0F172A;">${safeDate}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Preferred Time</td>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:14px;color:#0F172A;">${safeTime}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Residence Interest</td>
                  <td style="padding:12px 0;border-bottom:1px solid #D4E0EC;font-size:14px;color:#2E6495;font-weight:600;">${safePref}</td>
                </tr>
              </table>

              <div style="margin-top:24px;padding:18px 20px;background-color:#E8EEF5;border-left:3px solid #3B76AD;">
                <p style="margin:0 0 8px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Client Notes</p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#1E293B;">${safeMessage}</p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 36px;background-color:#E8EEF5;border-top:1px solid #D4E0EC;font-size:11px;color:#64748B;letter-spacing:0.6px;">
              Mirage Residences · 480 Mirage Promenade, Coral Quay, Biscayne Bay
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildVisitorConfirmationHtml(booking: SanitizedBooking, referenceId: string): string {
  const safeName = escapeHtml(booking.fullName);
  const safeDate = escapeHtml(booking.preferredDate);
  const safeTime = escapeHtml(booking.preferredTime);
  const safePref = escapeHtml(booking.apartmentPreference);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Viewing Slot Confirmed — Mirage Residences</title>
</head>
<body style="margin:0;padding:0;background-color:#F2F6FA;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F2F6FA;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#F8FAFD;border:1px solid #D4E0EC;">
          <tr>
            <td style="background-color:#0B1422;padding:36px;border-bottom:2px solid #3B76AD;text-align:center;">
              <p style="margin:0;font-size:11px;letter-spacing:5px;text-transform:uppercase;color:#7CB2DE;">MIRAGE RESIDENCES</p>
              <h1 style="margin:14px 0 0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:28px;color:#F8FAFD;">Your Viewing Slot Is Confirmed</h1>
              <p style="margin:10px 0 0;font-size:13px;font-style:italic;font-family:Georgia,'Times New Roman',serif;color:#CBD5E1;">An elevated perspective on extraordinary living.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:36px;">
              <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#1E293B;">Dear ${safeName},</p>
              <p style="margin:0 0 24px;font-size:14px;line-height:1.7;color:#334155;">
                Your private viewing appointment at Mirage Residences has been booked. A senior property advisor will welcome you at our Coral Quay gallery at your scheduled time.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#E8EEF5;padding:20px 24px;border:1px solid #D4E0EC;">
                <tr>
                  <td style="padding:6px 0;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Booking Status</td>
                  <td style="padding:6px 0;font-size:13px;color:#1F4B73;text-align:right;font-weight:700;">CONFIRMED</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Reference</td>
                  <td style="padding:6px 0;font-size:13px;color:#0F172A;text-align:right;font-weight:600;">${escapeHtml(referenceId)}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Residence</td>
                  <td style="padding:6px 0;font-size:13px;color:#2E6495;text-align:right;font-weight:600;">${safePref}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#64748B;">Booked Slot</td>
                  <td style="padding:6px 0;font-size:13px;color:#0F172A;text-align:right;font-weight:600;">${safeDate} · ${safeTime}</td>
                </tr>
              </table>
              <p style="margin:24px 0 0;font-size:13px;line-height:1.65;color:#64748B;">
                Private Sales Gallery · 480 Mirage Promenade, Coral Quay, Biscayne Bay
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export interface EmailDispatchResult {
  referenceId: string;
  salesMessageId: string;
  visitorConfirmationSent: boolean;
}

export async function sendBookingEmails(booking: SanitizedBooking): Promise<EmailDispatchResult> {
  const config = loadSmtpConfig();
  const referenceId = `MRG-${Date.now().toString(36).toUpperCase()}`;

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  try {
    await transporter.verify();
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Unable to connect to SMTP server.';
    throw new SmtpDeliveryError(`SMTP connection verification failed: ${reason}`);
  }

  let salesMessageId = '';
  try {
    const salesInfo = await transporter.sendMail({
      from: config.from,
      to: config.salesEmail,
      replyTo: booking.email,
      subject: `[Mirage Viewing] ${booking.apartmentPreference} — ${booking.fullName} (${booking.preferredDate})`,
      text: [
        `MIRAGE RESIDENCES — PRIVATE VIEWING REQUEST (${referenceId})`,
        `Name: ${booking.fullName}`,
        `Email: ${booking.email}`,
        `Phone: ${booking.phone}`,
        `Date: ${booking.preferredDate}`,
        `Time: ${booking.preferredTime}`,
        `Preference: ${booking.apartmentPreference}`,
        `Notes: ${booking.message || 'None'}`,
      ].join('\n'),
      html: buildSalesHtmlTemplate(booking, referenceId),
    });
    salesMessageId = salesInfo.messageId;
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Unknown SMTP transport error.';
    throw new SmtpDeliveryError(`Failed to deliver booking notification email: ${reason}`);
  }

  let visitorConfirmationSent = false;
  try {
    await transporter.sendMail({
      from: config.from,
      to: booking.email,
      subject: `Viewing Slot Confirmed (${referenceId}) — Mirage Residences`,
      text: [
        `Dear ${booking.fullName},`,
        '',
        'Your private viewing slot at Mirage Residences has been booked and confirmed.',
        `Booking Reference: ${referenceId}`,
        `Residence: ${booking.apartmentPreference}`,
        `Booked Slot: ${booking.preferredDate} at ${booking.preferredTime}`,
        '',
        'Private Sales Gallery: 480 Mirage Promenade, Coral Quay, Biscayne Bay',
      ].join('\n'),
      html: buildVisitorConfirmationHtml(booking, referenceId),
    });
    visitorConfirmationSent = true;
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Unable to send confirmation email.';
    throw new SmtpDeliveryError(`Failed to send visitor confirmation email: ${reason}`);
  }

  return {
    referenceId,
    salesMessageId,
    visitorConfirmationSent,
  };
}
