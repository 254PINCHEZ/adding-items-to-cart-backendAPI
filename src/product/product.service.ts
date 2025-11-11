import { getDbPool } from "../db/config.js";

// Get all products
export const getAllProductsService = async () => {
  const db = getDbPool();
  const result = await db.request().query("SELECT * FROM Products");
  return result.recordset;
};

// Get a single product by ID
export const getProductByIdService = async (product_id: number) => {
  const db = getDbPool();
  const result = await db
    .request()
    .input("product_id", product_id)
    .query("SELECT * FROM Products WHERE product_id = @product_id");
  return result.recordset[0] || null;
};

// Create a new product
export const createProductService = async (data: any) => {
  const db = getDbPool();
  const { name, price, image_url, description } = data;

  await db
    .request()
    .input("name", name)
    .input("price", price)
    .input("image_url", image_url)
    .input("description", description || null)
    .query(`
      INSERT INTO Products (name, price, image_url, description, created_at)
      VALUES (@name, @price, @image_url, @description, GETDATE())
    `);

  return { message: "✅ Product added successfully" };
};

// Delete a product by ID
export const deleteProductService = async (product_id: number) => {
  const db = getDbPool();
  await db
    .request()
    .input("product_id", product_id)
    .query("DELETE FROM Products WHERE product_id = @product_id");

  return { message: "🗑️ Product deleted" };
};
