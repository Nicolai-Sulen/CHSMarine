require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.send('CHS Marine API is running');
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ressurs ikke funnet' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
