
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
dotenv.config();

(async () => {
  console.log("SMTP_HOST:", process.env.SMTP_HOST);
  console.log("SMTP_PORT:", process.env.SMTP_PORT);
  console.log("CONTACT_EMAIL:", process.env.CONTACT_EMAIL);
  console.log("CONTACT_PASSWORD length:", process.env.CONTACT_PASSWORD?.length);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.office365.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    requireTLS: true,
    auth: {
      user: process.env.CONTACT_EMAIL,
      pass: process.env.CONTACT_PASSWORD,
    },
    logger: true,
    debug: true,
  });

  try {
    console.log("\n1) Verifying transporter...");
    await transporter.verify();  // <-- this isolates SMTP auth without sending mail
    console.log("✅ SMTP verify succeeded (auth works).");

    console.log("\n2) Sending test mail...");
    const info = await transporter.sendMail({
      from: process.env.CONTACT_EMAIL,
      to: process.env.CONTACT_EMAIL,
      subject: "SMTP proof test",
      text: "If you received this, SMTP auth works.",
    });
    console.log("✅ Sent:", info.messageId);
  } catch (err) {
    console.error("\n❌ SMTP verify/send failed:");
    console.error("Code:", err.code);
    console.error("Response:", err.response);
    console.error("Command:", err.command);
    process.exit(1);
  }
})();
