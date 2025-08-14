import nodemailer from "nodemailer";

// Transporter configuré pour IONOS SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.ionos.fr",
  port: 587,
  secure: false,
  auth: {
    user: process.env.MAIL_USER || "contact@petiskos.fr",
    pass: process.env.MAIL_PASS || "TON_MOT_DE_PASSE",
  },
});

export async function sendMail({ name, email, phone, date, time, people, message }) {
  try {
    const info = await transporter.sendMail({
      from: `"Réservation Petisko's" <${process.env.MAIL_USER || "contact@petiskos.fr"}>`,
      to: "petiskosbar49@gmail.com",
      subject: "Nouvelle réservation de table",
      text: `
Nom: ${name}
Email: ${email}
Téléphone: ${phone}
Date: ${date}
Heure: ${time}
Nombre de personnes: ${people}
Message: ${message}
      `,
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

    console.log("Email envoyé:", info.messageId);
    return { success: true };
  } catch (error) {
    console.error("Erreur envoi email:", error);
    return { success: false, error: error.message };
  }
}
