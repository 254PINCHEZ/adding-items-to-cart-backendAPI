import { Hono } from "hono";
import * as ProductController from "../product/product.controller.js";

const ProductRoutes = new Hono();

// ✅ CREATE PRODUCT
ProductRoutes.post("/products", ProductController.createProduct);

// ✅ GET ALL PRODUCTS
ProductRoutes.get('/products', ProductController.getAllProducts);

// ✅ GET PRODUCT BY ID
ProductRoutes.get("/products/:product_id", ProductController.getProductById);

// ✅ DELETE PRODUCT
ProductRoutes.delete("/products/:product_id", ProductController.deleteProduct);

export default ProductRoutes;
