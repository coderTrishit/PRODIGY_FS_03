import express from 'express';
import {
  addProduct,
  getProducts,
  getProductById,
  updateProductById,
  deleteProductById,
} from '../controllers/productController.js';

const router = express.Router();

router.post('/', addProduct);             // Create product
router.get('/', getProducts);             // Get all products
router.get('/:id', getProductById);       // Get product by ID
router.put('/:id', updateProductById);    // Update product by ID
router.delete('/:id', deleteProductById); // Delete product by ID

export default router;
