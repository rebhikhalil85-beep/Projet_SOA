const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Démarrage de l\'application Microservices...');

// Vérifier si Node.js est installé
try {
  execSync('node --version', { stdio: 'inherit' });
  console.log('✅ Node.js est installé');
} catch (error) {
  console.log('❌ Node.js n\'est pas installé!');
  process.exit(1);
}

// Vérifier la structure des dossiers
const requiredDirs = [
  'frontend',
  'backend/api-gateway', 
  'backend/user-service',
  'backend/product-service'
];

for (const dir of requiredDirs) {
  if (!fs.existsSync(dir)) {
    console.log(`❌ Dossier manquant: ${dir}`);
    process.exit(1);
  }
}

console.log('📁 Structure des dossiers vérifiée');

// Démarrer les services
console.log('🎯 Démarrage des services...');

const services = [
  { name: 'API Gateway', cmd: 'npm', args: ['run', 'dev'], cwd: 'backend/api-gateway' },
  { name: 'User Service', cmd: 'npm', args: ['run', 'dev'], cwd: 'backend/user-service' },
  { name: 'Product Service', cmd: 'npm', args: ['run', 'dev'], cwd: 'backend/product-service' },
  { name: 'Frontend', cmd: 'npm', args: ['run', 'serve'], cwd: 'frontend' }
];

services.forEach(service => {
  try {
    console.log(`📡 Démarrage ${service.name}...`);
    spawn(service.cmd, service.args, { 
      cwd: service.cwd,
      stdio: 'inherit',
      shell: true
    });
  } catch (error) {
    console.log(`❌ Erreur démarrage ${service.name}:`, error.message);
  }
});

console.log('');
console.log('✅ Tous les services sont en cours de démarrage...');
console.log('');
console.log('📊 URLs de l\'application:');
console.log('   🌐 Frontend:    http://localhost:8080');
console.log('   🔗 API Gateway: http://localhost:4000/graphql');
console.log('   👥 User Service: http://localhost:4001/graphql');
console.log('   📦 Product Service: http://localhost:4002/graphql');
console.log('');
console.log('🩺 Health Checks:');
console.log('   📡 API Gateway: http://localhost:4000/health');
console.log('   👥 User Service: http://localhost:4001/health');
console.log('   📦 Product Service: http://localhost:4002/health');
console.log('');
console.log('⏹️  Pour arrêter: npm run stop:dev');