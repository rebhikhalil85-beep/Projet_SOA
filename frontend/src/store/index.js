import { createStore } from 'vuex'

export default createStore({
  state: {
    users: [],
    products: [],
    loading: false
  },
  mutations: {
    SET_USERS(state, users) {
      state.users = users
    },
    SET_PRODUCTS(state, products) {
      state.products = products
    },
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    ADD_USER(state, user) {
      state.users.push(user)
    },
    ADD_PRODUCT(state, product) {
      state.products.push(product)
    }
  },
  actions: {
    setLoading({ commit }, loading) {
      commit('SET_LOADING', loading)
    }
  },
  getters: {
    getUsers: state => state.users,
    getProducts: state => state.products,
    isLoading: state => state.loading
  }
})