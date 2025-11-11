import { getDbPool } from "../db/config.js";

// Get all cart items
export const getAllCartItemsService = async () => {
  const db = getDbPool();
  const result = await db.request().query(`
    SELECT c.cart_id, p.name, p.price, p.image_url, c.quantity, 
    (p.price * c.quantity) AS total
    FROM Cart c
    INNER JOIN Products p ON c.product_id = p.product_id
  `);
  return result.recordset;
};

// Add item to cart
export const addItemToCartService = async (data:any) => {
  const db = getDbPool();
  const { product_id, quantity } = data;

  // Check if item already exists
  const existing = await db
    .request()
    .input("product_id", product_id)
    .query("SELECT * FROM Cart WHERE product_id = @product_id");

  if (existing.recordset.length > 0) {
    // Update quantity if exists
    await db
      .request()
      .input("product_id", product_id)
      .input("quantity", quantity)
      .query("UPDATE Cart SET quantity = quantity + @quantity WHERE product_id = @product_id");
    return { message: "🛒 Cart updated successfully" };
  }

  // Insert new item if not exists
  await db
    .request()
    .input("product_id", product_id)
    .input("quantity", quantity)
    .query("INSERT INTO Cart (product_id, quantity) VALUES (@product_id, @quantity)");
  return { message: "✅ Item added to cart" };
};

// Remove a specific item by cart_id
export const removeCartItemService = async (id:any) => {
  const db = getDbPool();
  await db.request().input("id", id).query("DELETE FROM Cart WHERE cart_id = @id");
  return { message: "🗑️ Item removed from cart" };
};

// Clear all cart items
export const clearCartService = async () => {
  const db = getDbPool();
  await db.request().query("DELETE FROM Cart");
  return { message: "🧹 Cart cleared" };
};
