# API Documentation

## GraphQL API Endpoints

### Base URLs
- **API Gateway**: `http://localhost:4000/graphql`
- **User Service**: `http://localhost:4001/graphql`
- **Product Service**: `http://localhost:4002/graphql`

## User Service Queries

### Get All Users
```graphql
query GetUsers {
  users {
    id
    name
    email
    createdAt
    updatedAt
  }
}

## Vue d'ensemble

Ce projet implémente une architecture microservices avec un frontend Vue.js, un API Gateway GraphQL et deux microservices (Utilisateurs et Produits).

## Architecture

```
Frontend (Vue.js) -> API Gateway (GraphQL) -> Microservices
                                              |
                    --------------------------+---------------------------
                    |                                                 |
            User Service (MySQL)                          Product Service (MongoDB)
```

## Endpoints GraphQL

### Queries

#### Utilisateurs
- `users: [User!]!` - Récupérer tous les utilisateurs
- `user(id: ID!): User` - Récupérer un utilisateur par ID

#### Produits
- `products: [Product!]!` - Récupérer tous les produits
- `product(id: ID!): Product` - Récupérer un produit par ID

### Mutations

#### Utilisateurs
- `createUser(name: String!, email: String!): User!` - Créer un utilisateur
- `updateUser(id: ID!, name: String!, email: String!): User!` - Mettre à jour un utilisateur
- `deleteUser(id: ID!): Boolean!` - Supprimer un utilisateur

#### Produits
- `createProduct(name: String!, description: String!, price: Float!, stock: Int!): Product!` - Créer un produit
- `updateProduct(id: ID!, name: String!, description: String!, price: Float!, stock: Int!): Product!` - Mettre à jour un produit
- `deleteProduct(id: ID!): Boolean!` - Supprimer un produit

## Types GraphQL

### User
```graphql
type User {
  id: ID!
  name: String!
  email: String!
  createdAt: String!
  updatedAt: String!
}
```

### Product
```graphql
type Product {
  id: ID!
  name: String!
  description: String!
  price: Float!
  stock: Int!
  createdAt: String!
  updatedAt: String!
}
```

## Exemples de requêtes

### Récupérer tous les utilisateurs
```graphql
query {
  users {
    id
    name
    email
    createdAt
  }
}
```

### Créer un utilisateur
```graphql
mutation {
  createUser(name: "Jean Dupont", email: "jean@example.com") {
    id
    name
    email
  }
}
```

### Récupérer tous les produits
```graphql
query {
  products {
    id
    name
    description
    price
    stock
  }
}
```

### Créer un produit
```graphql
mutation {
  createProduct(
    name: "iPhone 14",
    description: "Smartphone Apple",
    price: 999.99,
    stock: 50
  ) {
    id
    name
    price
    stock
  }
}
```

## Codes d'erreur

- `VALIDATION_ERROR` - Données d'entrée invalides
- `NOT_FOUND` - Ressource non trouvée
- `UNAUTHORIZED` - Non autorisé
- `FORBIDDEN` - Accès interdit
- `INTERNAL_ERROR` - Erreur interne du serveur
- `SERVICE_UNAVAILABLE` - Service indisponible

## Limites de l'API

- Taille maximale de requête: 1MB
- Taux de requêtes: 1000 requêtes par minute par IP
- Timeout: 30 secondes

## Support

Pour toute question ou problème, veuillez contacter l'équipe de développement.