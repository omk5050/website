const { Resend } = require("resend");
const nodemailer = require("nodemailer");

const buildMailText = (payload) => {
    return `
    New Contact Form Submission from Fayzora Website

    --------------------------------------------------
    Name:     ${payload.fullName || "N/A"}
    Email:    ${payload.email || "N/A"}
    Phone:    ${payload.phone || "N/A"}
    Company:  ${payload.company || "N/A"}
    Service:  ${payload.service || "N/A"}
    --------------------------------------------------

    Message:
    ${payload.message || "No message provided."}

    --------------------------------------------------
    Sent from: Fayzora Technologies Contact Form
    `.trim();
};

const sendContactEmail = async (payload) => {
    const {
        RESEND_API_KEY,
        CONTACT_TO_EMAIL,
        CONTACT_FROM_EMAIL,
        SMTP_HOST,
        SMTP_PORT,
        SMTP_USER,
        SMTP_PASS,
        SMTP_SECURE,
    } = process.env;

    const to = CONTACT_TO_EMAIL || "info@fayzoratech.com";
    const from = CONTACT_FROM_EMAIL || "onboarding@resend.dev";
    const subject = `New Contact Inquiry - ${payload.fullName || "Website Form"}`;
    const text = buildMailText(payload);

    // 1. Try Resend if API Key is present
    if (RESEND_API_KEY) {
        try {
            const resend = new Resend(RESEND_API_KEY);
            await resend.emails.send({
                from: `Fayzora Web <${from}>`,
                to,
                replyTo: payload.email,
                subject,
                text,
            });
            console.log(`Email sent successfully via Resend to ${to}`);
            return;
        } catch (error) {
            console.error("Resend failed, attempting fallback...", error);
        }
    }

    // 2. Fallback to Nodemailer if SMTP is configured
    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
        try {
            const transporter = nodemailer.createTransport({
                host: SMTP_HOST,
                port: Number(SMTP_PORT),
                secure: SMTP_SECURE === "true",
                auth: { user: SMTP_USER, pass: SMTP_PASS },
            });

            await transporter.sendMail({
                from: `"Fayzora Web" <${SMTP_USER}>`,
                to,
                replyTo: payload.email,
                subject,
                text,
            });
            console.log(`Email sent successfully via SMTP to ${to}`);
        } catch (error) {
            console.error("Nodemailer fallback failed:", error);
        }
    } else if (!RESEND_API_KEY) {
        console.warn("No email service configured (Resend or SMTP).");
    }
};

module.exports = { sendContactEmail };
