import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  return await resend.emails.send({
    from: "Preona <noreply@preona.in>",
    to,
    subject,
    html,
  });
}

export async function sendWhatsAppNotification({ phone, template, params }: any) {
  console.log(`Sending WhatsApp to ${phone} using template ${template}`, params);
  // Implementation for WhatsApp provider (e.g., Interakt, Wati, or Twilio)
}
