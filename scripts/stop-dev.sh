const { execSync } = require('child_process');

console.log('🛑 Arrêt de tous les services...');

try {
  // Tuer les processus Node.js
  if (process.platform === 'win32') {
    execSync('taskkill /f /im node.exe', { stdio: 'inherit' });
  } else {
    execSync('pkill -f node', { stdio: 'inherit' });
  }
  console.log('✅ Tous les services sont arrêtés');
} catch (error) {
  console.log('✅ Aucun service en cours d\'exécution');
}