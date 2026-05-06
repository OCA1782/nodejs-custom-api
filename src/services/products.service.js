const productsRepository = require('../repositories/products.repository');
const ApiError = require('../utils/ApiError');

async function getAllProducts() {
  return productsRepository.findAll();
}

async function getProductById(id) {
  const product = await productsRepository.findById(id);

  if (!product) {
    throw new ApiError(404, 'Ürün bulunamadı.');
  }

  return product;
}

async function createProduct(product) {
  return productsRepository.create(product);
}

async function updateProduct(id, product) {
  const updated = await productsRepository.update(id, product);

  if (!updated) {
    throw new ApiError(404, 'Güncellenecek ürün bulunamadı.');
  }

  return updated;
}

async function deleteProduct(id) {
  const deleted = await productsRepository.remove(id);

  if (!deleted) {
    throw new ApiError(404, 'Silinecek ürün bulunamadı.');
  }

  return deleted;
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
