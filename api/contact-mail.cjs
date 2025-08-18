import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Méthode non autorisée" });
  }

  const { name, email, subject, message, website } = req.body;

  // Protection anti-spam (honeypot)
  if (website) {
    return res.status(400).json({ success: false, error: "Spam détecté." });
  }

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, error: "Tous les champs obligatoires doivent être remplis." });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.ionos.fr",
    port: 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER, // ⚠️ à définir dans Vercel
      pass: process.env.MAIL_PASS, // ⚠️ à définir dans Vercel
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Contact Petisko's" <${process.env.MAIL_USER}>`,
      to: "petiskosbar49@gmail.com",
      subject: `Contact: ${subject}`,
      text: `Nom: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<b>Nom:</b> ${name}<br><b>Email:</b> ${email}<br><b>Message:</b> ${message}`,
    });

    console.log("Email contact envoyé:", info.messageId);
    return res.status(200).json({ success: true, message: "Votre message a bien été envoyé ✅" });
  } catch (error) {
    console.error("Erreur envoi email:", error);
    return res.status(500).json({ success: false, error: "Erreur lors de l'envoi du message. Merci de réessayer plus tard." });
  }
}
