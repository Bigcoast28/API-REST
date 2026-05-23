// ============================================
// routes/users.js — Routes CRUD utilisateurs
// ============================================

const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ─────────────────────────────────────────
// GET /users — Récupérer tous les utilisateurs
// ─────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    // Récupère tous les documents de la collection "users"
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la récupération des utilisateurs",
      error: error.message,
    });
  }
});

// ─────────────────────────────────────────
// GET /users/:id — Récupérer un utilisateur par ID
// ─────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    // Si aucun utilisateur trouvé avec cet ID
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `Utilisateur avec l'ID ${req.params.id} introuvable`,
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    // Gère les IDs MongoDB mal formés (ex: "abc")
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Format d'ID invalide",
      });
    }
    res.status(500).json({
      success: false,
      message: "Erreur serveur",
      error: error.message,
    });
  }
});

// ─────────────────────────────────────────
// POST /users — Créer un nouvel utilisateur
// ─────────────────────────────────────────
router.post("/", async (req, res) => {
  try {
    const { name, email, age } = req.body;

    // Validation manuelle des champs obligatoires
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Les champs 'name' et 'email' sont obligatoires",
      });
    }

    // Crée et enregistre le nouvel utilisateur
    const newUser = await User.create({ name, email, age });

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
      data: newUser,
    });
  } catch (error) {
    // Gère les erreurs de validation Mongoose
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Erreur de validation",
        errors: messages,
      });
    }

    // Gère les doublons d'email (index unique)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Cette adresse email est déjà utilisée",
      });
    }

    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la création",
      error: error.message,
    });
  }
});

// ─────────────────────────────────────────
// PUT /users/:id — Mettre à jour un utilisateur
// ─────────────────────────────────────────
router.put("/:id", async (req, res) => {
  try {
    const { name, email, age } = req.body;

    // findByIdAndUpdate retourne le document mis à jour (option { new: true })
    // runValidators : applique les validations du schéma lors de la mise à jour
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, age },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: `Utilisateur avec l'ID ${req.params.id} introuvable`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Utilisateur mis à jour avec succès",
      data: updatedUser,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Erreur de validation",
        errors: messages,
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Cette adresse email est déjà utilisée",
      });
    }

    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Format d'ID invalide",
      });
    }

    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la mise à jour",
      error: error.message,
    });
  }
});

// ─────────────────────────────────────────
// DELETE /users/:id — Supprimer un utilisateur
// ─────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: `Utilisateur avec l'ID ${req.params.id} introuvable`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Utilisateur supprimé avec succès",
      data: deletedUser,
    });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Format d'ID invalide",
      });
    }

    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la suppression",
      error: error.message,
    });
  }
});

module.exports = router;
