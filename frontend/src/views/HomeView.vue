<template>
  <div class="home">
    <div class="hero-section">
      <h1>Bienvenue dans l'Application Microservices</h1>
      <p>Cette application démontre une architecture microservices avec Vue.js, Node.js, GraphQL, MySQL et MongoDB</p>
    </div>
    
    <div class="features">
      <div class="feature-card">
        <h3>👥 Gestion des Utilisateurs</h3>
        <p>Microservice utilisant MySQL pour stocker les données utilisateurs</p>
      </div>
      <div class="feature-card">
        <h3>📦 Gestion des Produits</h3>
        <p>Microservice utilisant MongoDB pour stocker les données produits</p>
      </div>
      <div class="feature-card">
        <h3>🔗 API Gateway GraphQL</h3>
        <p>Point d'entrée unique pour tous les microservices</p>
      </div>
    </div>

    <div class="stats">
      <div class="stat-card">
        <h4>Utilisateurs</h4>
        <p class="stat-number">{{ usersCount }}</p>
      </div>
      <div class="stat-card">
        <h4>Produits</h4>
        <p class="stat-number">{{ productsCount }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { GraphQLClient } from 'graphql-request'
import { GET_USERS } from '../graphql/userQueries'
import { GET_PRODUCTS } from '../graphql/productQueries'

const client = new GraphQLClient('/graphql')

export default {
  name: 'HomeView',
  data() {
    return {
      usersCount: 0,
      productsCount: 0
    }
  },
  async mounted() {
    try {
      const usersData = await client.request(GET_USERS)
      const productsData = await client.request(GET_PRODUCTS)
      this.usersCount = usersData.users.length
      this.productsCount = productsData.products.length
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }
}
</script>

<style scoped>
.home {
  max-width: 1000px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  padding: 3rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
  margin-bottom: 2rem;
}

.hero-section h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.hero-section p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  min-width: 150px;
}

.stat-card h4 {
  color: #7f8c8d;
  margin-bottom: 0.5rem;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
}
</style>
