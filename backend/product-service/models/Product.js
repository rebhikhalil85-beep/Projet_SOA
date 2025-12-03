const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

function getCollection() {
  return db.getCollection('products');
}

async function create(productData) {
  const { name, price, description } = productData;
  const id = uuidv4();
  const now = new Date().toISOString();
  const product = {
    _id: id,
    name,
    price: parseFloat(price),
    description: description || '',
    createdAt: now,
    updatedAt: now
  };
  const collection = getCollection();
  await collection.insertOne(product);
  return { id: id, name, price: product.price, description: product.description, createdAt: product.createdAt, updatedAt: product.updatedAt };
}

async function findAll() {
  const collection = getCollection();
  const products = await collection.find().sort({ createdAt: -1 }).toArray();
  return products.map(p => ({ id: p._id, name: p.name, price: p.price, description: p.description, createdAt: p.createdAt, updatedAt: p.updatedAt }));
}

async function findById(id) {
  const collection = getCollection();
  const p = await collection.findOne({ _id: id });
  if (!p) return null;
  return { id: p._id, name: p.name, price: p.price, description: p.description, createdAt: p.createdAt, updatedAt: p.updatedAt };
}

async function update(id, productData) {
  const collection = getCollection();
  const now = new Date().toISOString();
  const updateFields = { updatedAt: now };
  if (productData.name !== undefined) updateFields.name = productData.name;
  if (productData.price !== undefined) updateFields.price = parseFloat(productData.price);
  if (productData.description !== undefined) updateFields.description = productData.description;
  const result = await collection.updateOne({ _id: id }, { $set: updateFields });
  if (result.matchedCount === 0) return null;
  return findById(id);
}

async function remove(id) {
  const collection = getCollection();
  const result = await collection.deleteOne({ _id: id });
  return result.deletedCount > 0;
}

module.exports = { create, findAll, findById, update, delete: remove };
