import { type Context } from "hono";

import {
  getAllCartItemsService,
  addItemToCartService,
  removeCartItemService,
  clearCartService
} from "./cart.service.js";

// GET /cart - Get all items
export const getAllCartItems = async (c:Context) => {
  const items = await getAllCartItemsService();
  return c.json(items);
};

// POST /cart - Add new item
export const addCartItem = async (c:Context ) => {
  const body = await c.req.json();
  const res = await addItemToCartService(body);
  return c.json(res);
};

// DELETE /cart/:id - Remove one item
export const removeCartItem = async (c:Context ) => {
  const id = Number(c.req.param("id"));
  const res = await removeCartItemService(id);
  return c.json(res);
};

// DELETE /cart - Clear all items
export const clearCart = async (c:Context ) => {
  const res = await clearCartService();
  return c.json(res);
};
