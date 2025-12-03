// Connexion à MongoDB
const mongoose = require('mongoose');

// Connexion à la base de données
mongoose.connect('mongodb://localhost:27017/product_service_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schéma du produit
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

// Données de test
const sampleProducts = [
  {
    name: 'iPhone 14',
    description: 'Smartphone Apple iPhone 14 avec écran 6.1 pouces',
    price: 999.99,
    stock: 50
  },
  {
    name: 'MacBook Pro',
    description: 'Ordinateur portable Apple MacBook Pro 13 pouces',
    price: 1299.99,
    stock: 25
  },
  {
    name: 'AirPods Pro',
    description: 'Écouteurs sans fil Apple AirPods Pro',
    price: 249.99,
    stock: 100
  },
  {
    name: 'iPad Air',
    description: 'Tablette Apple iPad Air 10.9 pouces',
    price: 599.99,
    stock: 30
  },
  {
    name: 'Apple Watch',
    description: 'Montre connectée Apple Watch Series 8',
    price: 399.99,
    stock: 40
  }
];

// Fonction d'initialisation
async function initializeDatabase() {
  try {
    // Vérifier la connexion
    await mongoose.connection.db.admin().ping();
    console.log('✅ Connexion à MongoDB établie');

    // Vider la collection existante
    await Product.deleteMany({});
    console.log('🗑️ Collection products vidée');

    // Insérer les données de test
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ ${insertedProducts.length} produits insérés`);

    // Afficher les produits insérés
    console.log('\nProduits créés:');
    insertedProducts.forEach(product => {
      console.log(`- ${product.name}: ${product.price}€ (${product.stock} en stock)`);
    });

  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
  } finally {
    // Fermer la connexion
    await mongoose.connection.close();
    console.log('🔒 Connexion MongoDB fermée');
  }
}

// Exécuter l'initialisation
initializeDatabase();
