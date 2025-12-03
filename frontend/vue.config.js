const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8080,
    proxy: {
      '/graphql': {
        target: 'http://localhost:4003',
        changeOrigin: true
      }
    }
  }
})
