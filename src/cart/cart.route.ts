import { Hono } from "hono";
import * as cartController from "./cart. controller.js";

const cartRoutes = new Hono();

// GET /cart - Get all cart items
cartRoutes.get("cart", cartController.getAllCartItems);

// POST /cart - Add item to cart
cartRoutes.post("cart", cartController.addCartItem);

// DELETE /cart/:id - Remove a specific item
cartRoutes.delete("cart/:id", cartController.removeCartItem);

// DELETE /cart - Clear all items
cartRoutes.delete("cart", cartController.clearCart);

export default cartRoutes;