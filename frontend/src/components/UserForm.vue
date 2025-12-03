<template>
  <div class="user-form">
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="name">Nom</label>
        <input id="name" v-model="form.name" type="text" required placeholder="Entrez le nom" />
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" required placeholder="Entrez l&#39;email" />
      </div>
      <div class="form-actions">
        <button type="button" @click="$emit('cancel')">Annuler</button>
        <button type="submit" :disabled="loading">{{ loading ? 'Enregistrement...' : (editingUser ? 'Modifier' : 'Créer') }}</button>
      </div>
    </form>
  </div>
  
  <div v-if="false" class="hidden">placeholder</div>
</template>

<script>
import { GraphQLClient } from 'graphql-request'
import { CREATE_USER, UPDATE_USER } from '../graphql/userMutations'

const client = new GraphQLClient('/graphql')

export default {
  name: 'UserForm',
  emits: ['user-saved', 'cancel'],
  props: {
    editingUser: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      form: {
        name: '',
        email: ''
      },
      loading: false
    }
  },
  watch: {
    editingUser: {
      immediate: true,
      handler(user) {
        if (user) {
          this.form.name = user.name
          this.form.email = user.email
        } else {
          this.form.name = ''
          this.form.email = ''
        }
      }
    }
  },
  methods: {
    async submitForm() {
      this.loading = true
      try {
        if (this.editingUser) {
          await client.request(UPDATE_USER, {
            id: this.editingUser.id,
            ...this.form
          })
        } else {
          await client.request(CREATE_USER, this.form)
        }
        this.$emit('user-saved')
      } catch (error) {
        console.error('Error saving user:', error)
        alert('Erreur lors de la sauvegarde')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.form-group { margin-bottom: 1rem; }
.form-actions { display: flex; gap: 0.5rem; }
</style>
