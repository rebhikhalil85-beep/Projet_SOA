const { MongoClient } = require('mongodb');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/product_service_db';

function extractDbName(uri) {
  try {
    const last = uri.split('/').filter(Boolean).pop();
    // strip query string if any
    return (last || '').split('?')[0] || undefined;
  } catch (_) {
    return undefined;
  }
}

const DB_NAME = process.env.MONGODB_DB || extractDbName(MONGODB_URI) || 'product_service_db';

class Database {
  constructor() {
    this.client = new MongoClient(MONGODB_URI);
    this.db = null;
  }

  async connect() {
    try {
      await this.client.connect();
      this.db = this.client.db(DB_NAME);
      console.log('✅ MongoDB connected successfully');
      
      // Create indexes
      await this.db.collection('products').createIndex({ name: 1 });
      await this.db.collection('products').createIndex({ createdAt: -1 });
      
      return this.db;
    } catch (error) {
      console.error('❌ MongoDB connection error:', error);
      throw error;
    }
  }

  getCollection(collectionName) {
    if (!this.db) {
      throw new Error('Database not connected');
    }
    return this.db.collection(collectionName);
  }

  async close() {
    await this.client.close();
  }
}

module.exports = new Database();
