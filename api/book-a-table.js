import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Méthode non autorisée" });
  }

  const { name, email, phone, date, time, people, message } = req.body;

  if (!name || !email || !phone || !date || !time || !people) {
    return res.status(400).json({ success: false, error: "Champs obligatoires manquants." });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.ionos.fr",
    port: 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER, // ⚠️ tu mets dans Vercel Settings
      pass: process.env.MAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Réservation Petisko's" <${process.env.MAIL_USER}>`,
      to: "petiskosbar49@gmail.com",
      subject: "Nouvelle réservation de table",
      html: `
        <b>Nom:</b> ${name}<br>
        <b>Email:</b> ${email}<br>
        <b>Téléphone:</b> ${phone}<br>
        <b>Date:</b> ${date}<br>
        <b>Heure:</b> ${time}<br>
        <b>Nombre de personnes:</b> ${people}<br>
        <b>Message:</b> ${message}
      `,
    });

    return res.status(200).json({ success: true, message: "Réservation envoyée ✅" });
  } catch (error) {
    console.error("Erreur SMTP:", error);
    return res.status(500).json({ success: false, error: "Erreur SMTP, réessayez plus tard." });
  }
}
