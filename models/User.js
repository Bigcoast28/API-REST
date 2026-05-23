// ============================================
// models/User.js — Schéma et modèle Mongoose
// ============================================

const mongoose = require("mongoose");

/**
 * Schéma Mongoose pour un utilisateur.
 *
 * Champs :
 *  - name  : nom complet (obligatoire)
 *  - email : adresse email unique (obligatoire)
 *  - age   : âge en années (optionnel, doit être positif)
 *
 * timestamps : ajoute automatiquement createdAt et updatedAt
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Le nom est obligatoire"],
      trim: true, // Supprime les espaces inutiles
      minlength: [2, "Le nom doit contenir au moins 2 caractères"],
      maxlength: [100, "Le nom ne peut pas dépasser 100 caractères"],
    },

    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true, // Index unique en base
      trim: true,
      lowercase: true, // Stocke toujours en minuscules
      match: [
        /^\S+@\S+\.\S+$/,
        "Veuillez fournir un email valide",
      ],
    },

    age: {
      type: Number,
      min: [0, "L'âge ne peut pas être négatif"],
      max: [150, "L'âge semble invalide"],
    },
  },
  {
    // Ajoute automatiquement createdAt et updatedAt
    timestamps: true,
  }
);

// Export du modèle (collection "users" dans MongoDB)
module.exports = mongoose.model("User", userSchema);
