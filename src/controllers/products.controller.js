const productsService = require('../services/products.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { validateProductPayload } = require('../utils/validators');

const getAllProducts = asyncHandler(async (req, res) => {
  const products = await productsService.getAllProducts();

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Geçerli bir id gönderilmelidir.');
  }

  const product = await productsService.getProductById(id);

  res.status(200).json({
    success: true,
    data: product
  });
});

const createProduct = asyncHandler(async (req, res) => {
  const validationError = validateProductPayload(req.body);
  if (validationError) throw new ApiError(400, validationError);

  const created = await productsService.createProduct({
    name: req.body.name.trim(),
    price: Number(req.body.price),
    stock: Number(req.body.stock)
  });

  res.status(201).json({
    success: true,
    message: 'Ürün başarıyla oluşturuldu.',
    data: created
  });
});

const updateProduct = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Geçerli bir id gönderilmelidir.');
  }

  const validationError = validateProductPayload(req.body);
  if (validationError) throw new ApiError(400, validationError);

  const updated = await productsService.updateProduct(id, {
    name: req.body.name.trim(),
    price: Number(req.body.price),
    stock: Number(req.body.stock)
  });

  res.status(200).json({
    success: true,
    message: 'Ürün başarıyla güncellendi.',
    data: updated
  });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError(400, 'Geçerli bir id gönderilmelidir.');
  }

  const deleted = await productsService.deleteProduct(id);

  res.status(200).json({
    success: true,
    message: 'Ürün başarıyla silindi.',
    data: deleted
  });
});

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
