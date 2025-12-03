# Mini Projet SOA

Une application complète démontrant une architecture SOA (Service-Oriented Architecture) avec microservices, comprenant un frontend Vue.js, un API Gateway GraphQL et deux microservices backend.

## 🏗️ Architecture

```
Frontend (Vue.js) → API Gateway (GraphQL) → Microservices
                                              ↓
                    ┌─────────────────────────┴─────────────────────────┐
                    │                                                   │
            User Service (MySQL)                          Product Service (MongoDB)
```

## 🚀 Technologies Utilisées

### Frontend
- **Vue.js 3** - Framework JavaScript progressif
- **Vue Router** - Navigation côté client
- **Vuex** - Gestion d'état
- **Apollo Client** - Client GraphQL
- **Bootstrap** - Framework CSS

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Apollo Server** - Serveur GraphQL
- **Sequelize** - ORM pour MySQL
- **Mongoose** - ODM pour MongoDB

### Bases de Données
- **MySQL** - Base de données relationnelle (User Service)
- **MongoDB** - Base de données NoSQL (Product Service)

## 📁 Structure du Projet

```
mini-projet-soa/
├── frontend/                    # Application Vue.js
│   ├── public/
│   ├── src/
│   │   ├── components/         # Composants Vue
│   │   ├── views/             # Pages de l'application
│   │   ├── router/            # Configuration Vue Router
│   │   ├── store/             # Store Vuex
│   │   ├── graphql/           # Requêtes GraphQL
│   │   └── main.js            # Point d'entrée
│   └── package.json
├── backend/
│   ├── api-gateway/           # Gateway GraphQL
│   │   ├── schema/            # Schémas GraphQL
│   │   ├── resolvers/         # Résolveurs
│   │   └── server.js
│   ├── user-service/          # Microservice Utilisateurs
│   │   ├── models/             # Modèles Sequelize
│   │   ├── schema/            # Schémas GraphQL
│   │   ├── resolvers/         # Résolveurs
│   │   └── server.js
│   ├── product-service/        # Microservice Produits
│   │   ├── models/             # Modèles Mongoose
│   │   ├── schema/            # Schémas GraphQL
│   │   ├── resolvers/         # Résolveurs
│   │   └── server.js
│   └── shared/                # Utilitaires partagés
├── database/                  # Scripts de base de données
│   ├── mysql/               # Scripts MySQL
│   └── mongodb/             # Scripts MongoDB
├── docs/                    # Documentation
├── scripts/                 # Scripts de développement
└── package.json            # Configuration racine
```

## 🎯 Fonctionnalités

### Frontend
- Liste et gestion des utilisateurs
- Liste et gestion des produits
- Interface responsive
- Communication GraphQL avec le backend

### API Gateway
- Agrégation des données des microservices
- Interface GraphQL unifiée
- Routage vers les services appropriés

### User Service
- CRUD complet sur les utilisateurs
- Validation des données
- Stockage MySQL

### Product Service
- CRUD complet sur les produits
- Gestion du stock
- Stockage MongoDB

## 🛠️ Installation

### Prérequis
- Node.js (v16+)
- MySQL (v8.0+)
- MongoDB (v4.4+)

### Installation Rapide
```bash
# Cloner le projet
git clone <url-du-repo>
cd mini-projet-soa

# Installer toutes les dépendances
npm run install:all

# Initialiser les bases de données
npm run db:init

# Démarrer tous les services
npm start
```

### Installation Manuelle
Voir le [Guide d'Installation](docs/SETUP_GUIDE.md) pour les instructions détaillées.

## 📚 Documentation

- [Documentation API](docs/API_DOCS.md) - Référence complète de l'API GraphQL
- [Guide d'Installation](docs/SETUP_GUIDE.md) - Instructions d'installation détaillées

## 🔧 Scripts Disponibles

```bash
# Développement
npm run dev              # Démarrer tous les services en mode dev
npm run dev:frontend     # Démarrer uniquement le frontend
npm run dev:gateway      # Démarrer uniquement l'API Gateway
npm run dev:user-service # Démarrer uniquement le User Service
npm run dev:product-service # Démarrer uniquement le Product Service

# Base de données
npm run db:init          # Initialiser les bases de données

# Build
npm run build           # Build du frontend

# Scripts personnalisés
./scripts/start-dev.sh  # Démarrer tous les services
./scripts/stop-dev.sh   # Arrêter tous les services
```

## 🌐 URLs de Développement

- **Frontend**: http://localhost:8080
- **API Gateway GraphQL**: http://localhost:4000/graphql
- **User Service**: http://localhost:4001/health
- **Product Service**: http://localhost:4002/health

## 🧪 Tests

Les tests peuvent être ajoutés dans chaque service:
```bash
# Frontend
cd frontend && npm test

# Backend services
cd backend/api-gateway && npm test
cd backend/user-service && npm test
cd backend/product-service && npm test
```

## 📈 Améliorations Futures

- [ ] Authentification JWT
- [ ] Tests unitaires et d'intégration
- [ ] Dockerisation
- [ ] CI/CD pipeline
- [ ] Monitoring et logging centralisé
- [ ] Cache Redis
- [ ] Rate limiting
- [ ] Documentation OpenAPI pour les endpoints REST

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez:
1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Auteurs

- **Votre Nom** - *Travail initial* - [VotreGitHub](https://github.com/votreusername)

## 🙏 Remerciements

- Équipe de développement
- Communauté open source
- Contributeurs du projet