<template>
  <div class="user-list">
    <div v-for="user in users" :key="user.id" class="user-item">
      <div class="user-details">
        <h3>{{ user.name }}</h3>
        <p>{{ user.email }}</p>
        <small>Créé le: {{ formatDate(user.createdAt) }}</small>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserList',
  props: {
    users: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('fr-FR')
    }
  }
}
</script>

<style scoped>
.user-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-details h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.user-details p {
  margin: 0 0 0.5rem 0;
  color: #7f8c8d;
}

.user-details small {
  color: #95a5a6;
}
</style>