import { HttpError } from "./httpError.js";

// product id -> { product, quantity }, lost when the server stops
const lines = new Map();

const money = (value) => Math.round(value * 100) / 100;

function toJson({ product, quantity }) {
  return {
    id: product.id,
    title: product.title,
    thumbnail: product.thumbnail,
    price: product.price,
    stock: product.stock,
    quantity,
    lineTotal: money(product.price * quantity),
  };
}

function getLine(id) {
  const line = lines.get(Number(id));
  if (!line) throw new HttpError(404, "That product is not in the cart");
  return line;
}

function checkQuantity(quantity, stock) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new HttpError(400, "Quantity has to be a whole number above 0");
  }
  if (quantity > stock) {
    throw new HttpError(400, `Sorry, we only have ${stock} of these`);
  }
}

export function list() {
  return [...lines.values()].map(toJson);
}

export function add(product, quantity) {
  checkQuantity(quantity, product.stock);
  const total = quantity + (lines.get(product.id)?.quantity ?? 0);
  checkQuantity(total, product.stock);

  const line = { product, quantity: total };
  lines.set(product.id, line);
  return toJson(line);
}

export function setQuantity(id, quantity) {
  const line = getLine(id);
  checkQuantity(quantity, line.product.stock);
  line.quantity = quantity;
  return toJson(line);
}

export function remove(id) {
  getLine(id);
  lines.delete(Number(id));
}

export function empty() {
  lines.clear();
}

export function summary() {
  const items = list();
  return {
    products: items.length,
    units: items.reduce((sum, item) => sum + item.quantity, 0),
    total: money(items.reduce((sum, item) => sum + item.lineTotal, 0)),
  };
}
