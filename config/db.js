// ============================================
// config/db.js — Connexion à MongoDB via Mongoose
// ============================================

const mongoose = require("mongoose");

/**
 * Établit la connexion à MongoDB.
 * Utilise l'URI défini dans les variables d'environnement.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Options recommandées pour éviter les avertissements Mongoose
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB connecté : ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Erreur de connexion MongoDB : ${error.message}`);
    // Arrête le processus Node en cas d'échec critique
    process.exit(1);
  }
};

module.exports = connectDB;
