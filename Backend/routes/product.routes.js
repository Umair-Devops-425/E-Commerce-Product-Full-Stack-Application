import express from "express"
import { getProducts, createProduct, updateProduct, deleteProduct } from "../controller/product.controller.js";

const router = express.Router()

// Get All Product
router.get('/', getProducts);

// Create Product
router.post('/', createProduct);

// Update a Product
router.put("/:id", updateProduct);

// Delete Product
router.delete("/:id", deleteProduct);

export default router