# API REST — Gestion des Utilisateurs

API REST complète avec Express.js et MongoDB (Mongoose).

## Stack technique

- **Node.js** — Runtime JavaScript
- **Express.js** — Framework web
- **MongoDB** — Base de données NoSQL
- **Mongoose** — ODM pour MongoDB
- **dotenv** — Gestion des variables d'environnement

---

## Installation

```bash
# 1. Cloner / télécharger le projet
cd api-users

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
# Éditer le fichier .env avec votre URI MongoDB
```

## Lancer le serveur

```bash
# Production
npm start

# Développement (avec rechargement automatique)
npm run dev
```

---

## Structure du projet

```
api-users/
├── config/
│   └── db.js           # Connexion MongoDB
├── models/
│   └── User.js         # Schéma Mongoose
├── routes/
│   └── users.js        # Routes CRUD
├── .env                # Variables d'environnement
├── .gitignore
├── package.json
├── README.md
└── server.js           # Point d'entrée
```

---

## Endpoints

| Méthode | Route         | Description                      | Status |
|---------|---------------|----------------------------------|--------|
| GET     | /             | Infos API                        | 200    |
| GET     | /users        | Récupérer tous les utilisateurs  | 200    |
| GET     | /users/:id    | Récupérer un utilisateur par ID  | 200    |
| POST    | /users        | Créer un utilisateur             | 201    |
| PUT     | /users/:id    | Mettre à jour un utilisateur     | 200    |
| DELETE  | /users/:id    | Supprimer un utilisateur         | 200    |

---

## Tests Postman

### POST /users — Créer un utilisateur

```
POST http://localhost:3000/users
Content-Type: application/json

{
  "name": "Alice Dupont",
  "email": "alice@example.com",
  "age": 28
}
```

**Réponse 201 :**
```json
{
  "success": true,
  "message": "Utilisateur créé avec succès",
  "data": {
    "_id": "64abc123...",
    "name": "Alice Dupont",
    "email": "alice@example.com",
    "age": 28,
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
}
```

---

### GET /users — Lire tous les utilisateurs

```
GET http://localhost:3000/users
```

**Réponse 200 :**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

---

### GET /users/:id — Lire un utilisateur

```
GET http://localhost:3000/users/64abc123...
```

---

### PUT /users/:id — Mettre à jour

```
PUT http://localhost:3000/users/64abc123...
Content-Type: application/json

{
  "name": "Alice Martin",
  "email": "alice.martin@example.com",
  "age": 29
}
```

---

### DELETE /users/:id — Supprimer

```
DELETE http://localhost:3000/users/64abc123...
```

---

## Modèle User

| Champ     | Type   | Requis | Unique | Contraintes            |
|-----------|--------|--------|--------|------------------------|
| name      | String | ✅     | ❌     | min: 2, max: 100 chars |
| email     | String | ✅     | ✅     | format email valide    |
| age       | Number | ❌     | ❌     | min: 0, max: 150       |

---

## Codes HTTP utilisés

| Code | Signification              |
|------|----------------------------|
| 200  | Succès                     |
| 201  | Ressource créée            |
| 400  | Requête invalide           |
| 404  | Ressource introuvable      |
| 500  | Erreur interne du serveur  |
