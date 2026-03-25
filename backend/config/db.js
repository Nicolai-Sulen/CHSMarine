const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/chsmarine';

  if (!process.env.MONGO_URI) {
    console.warn('WARN: MONGO_URI er ikke satt. Fallback til lokal MongoDB:', mongoUri);
    console.warn('Du bør sette MONGO_URI i backend/.env for Atlas eller produksjon.');
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.error('Sjekk at MongoDB kjører lokalt (mongodb://127.0.0.1:27017) eller at MONGO_URI er korrekt.');
    process.exit(1);
  }
};

module.exports = connectDB;
