const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

router.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

router.post('/contact', async (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email og message må fylles ut' });
  }

  try {
    const newMessage = await Message.create({ name, email, phone, message });
    return res.status(201).json({ message: 'Melding mottatt', data: newMessage });
  } catch (err) {
    console.error('Feil i DB:', err);
    return res.status(500).json({ error: 'Serverfeil, prøv senere' });
  }
});

module.exports = router;
