# Guide d'Installation - Mini Projet SOA

## Prérequis

- Node.js (v16 ou supérieur)
- MySQL (v8.0 ou supérieur)
- MongoDB (v4.4 ou supérieur)
- Git

## Installation

### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd mini-projet-soa
```

### 2. Installer les dépendances

#### Frontend
```bash
cd frontend
npm install
cd ..
```

#### API Gateway
```bash
cd backend/api-gateway
npm install
cd ../..
```

#### User Service
```bash
cd backend/user-service
npm install
cd ../..
```

#### Product Service
```bash
cd backend/product-service
npm install
cd ../..
```

### 3. Configuration des bases de données

#### MySQL
1. Démarrer MySQL
2. Exécuter le script d'initialisation:
```bash
mysql -u root -p < database/mysql/init.sql
```
3. Insérer les données de test:
```bash
mysql -u root -p < database/mysql/data.sql
```

#### MongoDB
1. Démarrer MongoDB
2. Initialiser les données:
```bash
node database/mongodb/init.js
```

### 4. Configuration des variables d'environnement

Copier les fichiers `.env.example` (si présents) ou créer les fichiers `.env` dans chaque service avec les configurations appropriées.

### 5. Démarrer les services

Utiliser les scripts de démarrage:
```bash
# Démarrer tous les services
./scripts/start-dev.sh

# Ou démarrer manuellement chaque service:
cd backend/user-service && npm run dev &
cd backend/product-service && npm run dev &
cd backend/api-gateway && npm run dev &
cd frontend && npm run serve
```

## Vérification

- Frontend: http://localhost:8080
- API Gateway GraphQL: http://localhost:4000/graphql
- User Service: http://localhost:4001/health
- Product Service: http://localhost:4002/health

## Développement

### Structure du projet
```
mini-projet-soa/
├── frontend/          # Application Vue.js
├── backend/
│   ├── api-gateway/   # Gateway GraphQL
│   ├── user-service/  # Microservice Utilisateurs (MySQL)
│   └── product-service/ # Microservice Produits (MongoDB)
├── database/          # Scripts de base de données
└── docs/             # Documentation
```

### Scripts disponibles
- `npm run dev` - Mode développement
- `npm start` - Mode production
- `npm run lint` - Linter
- `npm run build` - Build (frontend)

## Dépannage

### Problèmes courants

1. **Port déjà utilisé**: Modifier le PORT dans le fichier .env
2. **Connexion base de données**: Vérifier les credentials dans .env
3. **Erreurs CORS**: Vérifier la configuration CORS dans les services

### Logs
Les logs sont disponibles dans:
- Console (mode dev)
- Fichiers logs dans chaque service

## Support

Pour toute question, créer une issue sur le repository Git.