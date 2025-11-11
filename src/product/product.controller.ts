import { type Context } from "hono";
import * as ProductService from "../product/product.service.js";

// ✅ GET ALL PRODUCTS
export const getAllProducts = async (c: Context) => {
  try {
    const products = await ProductService.getAllProductsService();

    if (products.length === 0) {
      return c.json({ message: "No products found" }, 404);
    }

    return c.json(products);
  } catch (error: any) {
    console.log("Error fetching products:", error.message);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
};

// ✅ GET PRODUCT BY ID
export const getProductById = async (c: Context) => {
  const product_id = parseInt(c.req.param("product_id"));

  try {
    const product = await ProductService.getProductByIdService(product_id);

    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }

    return c.json(product);
  } catch (error: any) {
    console.log("Error fetching product:", error.message);
    return c.json({ error: "Internal server error" }, 500);
  }
};

// ✅ CREATE PRODUCT
export const createProduct = async (c: Context) => {
  try {
    const body = await c.req.json();
    const { name, price, image_url, description } = body;

    if (!name || !price || !image_url) {
      return c.json({ error: "Name, price, and image URL are required" }, 400);
    }

    const message = await ProductService.createProductService({
      name,
      price,
      image_url,
      description,
    });

    return c.json({ message }, 201);
  } catch (error: any) {
    console.log("Error creating product:", error.message);
    return c.json({ error: "Internal server error" }, 500);
  }
};

// ✅ DELETE PRODUCT
export const deleteProduct = async (c: Context) => {
  const product_id = parseInt(c.req.param("product_id"));

  try {
    const product = await ProductService.getProductByIdService(product_id);

    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }

    const message = await ProductService.deleteProductService(product_id);
    return c.json({ message }, 200);
  } catch (error: any) {
    console.log("Error deleting product:", error.message);
    return c.json({ error: "Internal server error" }, 500);
  }
};
