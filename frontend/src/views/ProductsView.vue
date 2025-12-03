<template>
  <div class="products-view">
    <div class="header">
      <h1>Gestion des Produits</h1>
      <button @click="showProductForm = true" class="btn-primary">
        + Nouveau Produit
      </button>
    </div>

    <ProductForm 
      v-if="showProductForm"
      @product-saved="handleProductSaved"
      @cancel="showProductForm = false"
    />

    <div class="products-grid" v-if="!loading">
      <div v-for="product in products" :key="product.id" class="product-card">
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="price">{{ formatPrice(product.price) }}</p>
          <p class="description">{{ product.description }}</p>
          <small>Créé le: {{ formatDate(product.createdAt) }}</small>
        </div>
        <div class="product-actions">
          <button @click="editProduct(product)" class="btn-secondary">Modifier</button>
          <button @click="deleteProduct(product.id)" class="btn-danger">Supprimer</button>
        </div>
      </div>
    </div>

    <div v-else class="loading">
      Chargement des produits...
    </div>

    <div v-if="products.length === 0 && !loading" class="empty-state">
      Aucun produit trouvé
    </div>
  </div>
</template>

<script>
import { GraphQLClient } from 'graphql-request'
import { GET_PRODUCTS } from '../graphql/productQueries'
import { DELETE_PRODUCT } from '../graphql/productMutations'
import ProductForm from '../components/ProductForm.vue'

const client = new GraphQLClient('/graphql')

export default {
  name: 'ProductsView',
  components: {
    ProductForm
  },
  data() {
    return {
      products: [],
      loading: false,
      showProductForm: false,
      editingProduct: null
    }
  },
  async mounted() {
    await this.loadProducts()
  },
  methods: {
    async loadProducts() {
      this.loading = true
      try {
        const data = await client.request(GET_PRODUCTS)
        this.products = data.products
      } catch (error) {
        console.error('Error loading products:', error)
        alert('Erreur lors du chargement des produits')
      } finally {
        this.loading = false
      }
    },
    async deleteProduct(productId) {
      if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
        try {
          await client.request(DELETE_PRODUCT, { id: productId })
          this.products = this.products.filter(product => product.id !== productId)
        } catch (error) {
          console.error('Error deleting product:', error)
          alert('Erreur lors de la suppression')
        }
      }
    },
    editProduct(product) {
      this.editingProduct = product
      this.showProductForm = true
    },
    handleProductSaved() {
      this.showProductForm = false
      this.editingProduct = null
      this.loadProducts()
    },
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
.products-view {
  max-width: 1000px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.product-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-info h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #27ae60;
  margin: 0.5rem 0;
}

.description {
  color: #7f8c8d;
  margin: 0.5rem 0;
  flex-grow: 1;
}

.product-info small {
  color: #95a5a6;
}

.product-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn-primary {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
}

.btn-primary:hover {
  background-color: #2980b9;
}

.btn-secondary {
  background-color: #95a5a6;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
}

.btn-danger {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  flex: 1;
}

.btn-secondary:hover {
  background-color: #7f8c8d;
}

.btn-danger:hover {
  background-color: #c0392b;
}

.loading, .empty-state {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
  font-size: 1.1rem;
}
</style>
