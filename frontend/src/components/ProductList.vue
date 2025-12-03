<template>
  <div class="product-list">
    <div v-for="product in products" :key="product.id" class="product-item">
      <div class="product-details">
        <h3>{{ product.name }}</h3>
        <p class="price">{{ formatPrice(product.price) }}</p>
        <p class="description">{{ product.description }}</p>
        <small>Créé le: {{ formatDate(product.createdAt) }}</small>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductList',
  props: {
    products: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
      }).format(price)
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('fr-FR')
    }
  }
}
</script>

<style scoped>
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.product-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.product-details h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #27ae60;
  margin: 0.5rem 0;
}

.description {
  color: #7f8c8d;
  margin: 0.5rem 0;
}

.product-details small {
  color: #95a5a6;
}
</style>