// ============================================
// server.js — Point d'entrée de l'application
// ============================================

// Chargement des variables d'environnement depuis .env
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

// ── Initialisation de l'application Express ─
const app = express();

// ── Connexion à MongoDB ──────────────────────
connectDB();

// ── Middlewares globaux ──────────────────────

// Parse les requêtes JSON (body parser)
app.use(express.json());

// Parse les données URL-encodées (formulaires HTML)
app.use(express.urlencoded({ extended: false }));

// ── Routes ───────────────────────────────────

// Route d'accueil — vérification que l'API tourne
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 API Users opérationnelle",
    version: "1.0.0",
    endpoints: {
      "GET    /users":      "Récupérer tous les utilisateurs",
      "GET    /users/:id":  "Récupérer un utilisateur par ID",
      "POST   /users":      "Créer un nouvel utilisateur",
      "PUT    /users/:id":  "Mettre à jour un utilisateur",
      "DELETE /users/:id":  "Supprimer un utilisateur",
    },
  });
});

// Montage du routeur utilisateurs sur le préfixe /users
app.use("/users", require("./routes/users"));

// ── Gestion des routes inexistantes (404) ────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route introuvable : ${req.method} ${req.originalUrl}`,
  });
});

// ── Gestionnaire d'erreurs global ────────────
app.use((err, req, res, next) => {
  console.error("Erreur non gérée :", err.stack);
  res.status(500).json({
    success: false,
    message: "Erreur interne du serveur",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// ── Démarrage du serveur ─────────────────────
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📡 URL locale : http://localhost:${PORT}`);
  console.log(`📋 Routes disponibles : http://localhost:${PORT}/\n`);
});
