// api/book-a-table.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Configuration SMTP IONOS
const transporter = nodemailer.createTransport({
  host: "smtp.ionos.fr",
  port: 587,
  secure: false,
  auth: {
    user: "contact@petiskos.fr",
    pass: "q83UQYD8XxX3AKBZkkHm",
  },
});

// Route de réservation
app.post("/api/book-a-table", async (req, res) => {
  const { name, email, phone, date, time, people, message } = req.body;

  try {
    await transporter.sendMail({
      from: `"Réservation Petisko's" <contact@petiskos.fr>`,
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

    res.json({ success: true });
  } catch (error) {
    console.error("Erreur SMTP:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur API démarré sur http://localhost:${PORT}`);
});
