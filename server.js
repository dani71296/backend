const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sendMail = require('./mailer');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  try {
    await sendMail({
      to: process.env.EMAIL_USER,
      subject: `Nuevo mensaje de ${name}`,
      text: `Email: ${email}\nMensaje: ${message}`,
      html: `<p><strong>Email:</strong> ${email}</p><p>${message}</p>`,
    });

    res.status(200).json({ success: 'Mensaje enviado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al enviar el mensaje' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
