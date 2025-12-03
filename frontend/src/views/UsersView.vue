<template>
  <div class="users-view">
    <div class="header">
      <h1>Gestion des Utilisateurs</h1>
      <button @click="showUserForm = true" class="btn-primary">
        + Nouvel Utilisateur
      </button>
    </div>

    <UserForm 
      v-if="showUserForm"
      :editing-user="editingUser"
      @user-saved="handleUserSaved"
      @cancel="showUserForm = false"
    />

    <div class="users-list" v-if="!loading">
      <div v-for="user in users" :key="user.id" class="user-card">
        <div class="user-info">
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
          <small>Créé le: {{ formatDate(user.createdAt) }}</small>
        </div>
        <div class="user-actions">
          <button @click="editUser(user)" class="btn-secondary">Modifier</button>
          <button @click="deleteUser(user.id)" class="btn-danger">Supprimer</button>
        </div>
      </div>
    </div>

    <div v-else class="loading">
      Chargement des utilisateurs...
    </div>

    <div v-if="users.length === 0 && !loading" class="empty-state">
      Aucun utilisateur trouvé
    </div>
  </div>
</template>

<script>
import { GraphQLClient } from 'graphql-request'
import { GET_USERS, GET_USER } from '../graphql/userQueries'
import { DELETE_USER } from '../graphql/userMutations'
import UserForm from '../components/UserForm.vue'

const client = new GraphQLClient('/graphql')

export default {
  name: 'UsersView',
  components: {
    UserForm
  },
  data() {
    return {
      users: [],
      loading: false,
      showUserForm: false,
      editingUser: null
    }
  },
  async mounted() {
    await this.loadUsers()
  },
  methods: {
    async loadUsers() {
      this.loading = true
      try {
        const data = await client.request(GET_USERS)
        this.users = data.users
      } catch (error) {
        console.error('Error loading users:', error)
        alert('Erreur lors du chargement des utilisateurs')
      } finally {
        this.loading = false
      }
    },
    async deleteUser(userId) {
      if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
        try {
          await client.request(DELETE_USER, { id: userId })
          this.users = this.users.filter(user => user.id !== userId)
        } catch (error) {
          console.error('Error deleting user:', error)
          alert('Erreur lors de la suppression')
        }
      }
    },
    editUser(user) {
      this.editingUser = user
      this.showUserForm = true
    },
    handleUserSaved() {
      this.showUserForm = false
      this.editingUser = null
      this.loadUsers()
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('fr-FR')
    }
  }
}
</script>

<style scoped>
.users-view {
  max-width: 800px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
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

.users-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.user-info p {
  margin: 0 0 0.5rem 0;
  color: #7f8c8d;
}

.user-info small {
  color: #95a5a6;
}

.user-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-secondary {
  background-color: #95a5a6;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.btn-danger {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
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
