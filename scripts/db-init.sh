const { execSync } = require('child_process');
const fs = require('fs');

console.log('🗃️ Initialisation des bases de données...');

// Vérifier si les fichiers d'initialisation existent
if (fs.existsSync('database/mysql/init.sql')) {
  try {
    console.log('🐬 Initialisation MySQL...');
    execSync('mysql -u root < database/mysql/init.sql', { stdio: 'inherit' });
    console.log('✅ Base de données MySQL initialisée');
  } catch (error) {
    console.log('⚠️ Erreur MySQL:', error.message);
  }
} else {
  console.log('⚠️ Fichier MySQL init.sql non trouvé');
}

if (fs.existsSync('database/mongodb/init.js')) {
  try {
    console.log('🍃 Initialisation MongoDB...');
    execSync('mongosh --file database/mongodb/init.js --quiet', { stdio: 'inherit' });
    console.log('✅ Base de données MongoDB initialisée');
  } catch (error) {
    console.log('⚠️ Erreur MongoDB:', error.message);
  }
} else {
  console.log('⚠️ Fichier MongoDB init.js non trouvé');
}