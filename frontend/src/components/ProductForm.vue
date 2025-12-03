<template>
  <div class="modal-overlay">
    <div class="modal">
      <h2>{{ editingProduct ? 'Modifier' : 'Nouveau' }} Produit</h2>
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="name">Nom:</label>
          <input
            type="text"
            id="name"
            v-model="form.name"
            required
            placeholder="Entrez le nom du produit"
          >
        </div>
        
        <div class="form-group">
          <label for="price">Prix (€):</label>
          <input
            type="number"
            id="price"
            v-model="form.price"
            step="0.01"
            min="0"
            required
            placeholder="Entrez le prix"
          >
        </div>

        <div class="form-group">
          <label for="description">Description:</label>
          <textarea
            id="description"
            v-model="form.description"
            rows="3"
            placeholder="Entrez la description du produit"
          ></textarea>
        </div>

        <div class="form-actions">
          <button type="button" @click="$emit('cancel')" class="btn-cancel">
            Annuler
          </button>
          <button type="submit" :disabled="loading" class="btn-submit">
            {{ loading ? 'Enregistrement...' : (editingProduct ? 'Modifier' : 'Créer') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { GraphQLClient } from 'graphql-request'
import { CREATE_PRODUCT, UPDATE_PRODUCT } from '../graphql/productMutations'

const client = new GraphQLClient('/graphql')

export default {
  name: 'ProductForm',
  props: {
    editingProduct: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      form: {
        name: '',
        price: 0,
        description: ''
      },
      loading: false
    }
  },
  watch: {
    editingProduct: {
      immediate: true,
      handler(product) {
        if (product) {
          this.form.name = product.name
          this.form.price = product.price
          this.form.description = product.description || ''
        } else {
          this.form.name = ''
          this.form.price = 0
          this.form.description = ''
        }
      }
    }
  },
  methods: {
    async submitForm() {
      this.loading = true
      try {
        const variables = {
          ...this.form,
          price: parseFloat(this.form.price)
        }

        if (this.editingProduct) {
          await client.request(UPDATE_PRODUCT, {
            id: this.editingProduct.id,
            ...variables
          })
        } else {
          await client.request(CREATE_PRODUCT, variables)
        }
        
        this.$emit('product-saved')
        this.form.name = ''
        this.form.price = 0
        this.form.description = ''
      } catch (error) {
        console.error('Error saving product:', error)
        alert('Erreur lors de la sauvegarde')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 90%;
  max-width: 500px;
}

.modal h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: bold;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3498db;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1.5rem;
}

.btn-cancel {
  background-color: #95a5a6;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
}

.btn-submit {
  background-color: #27ae60;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
}

.btn-cancel:hover {
  background-color: #7f8c8d;
}

.btn-submit:hover:not(:disabled) {
  background-color: #219a52;
}

.btn-submit:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}
</style>
