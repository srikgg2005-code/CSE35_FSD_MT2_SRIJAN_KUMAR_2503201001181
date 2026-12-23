import express from "express";
import cors from "cors";
import * as catalog from "./catalog.js";
import * as cart from "./cart.js";
import { HttpError } from "./httpError.js";

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors());
app.use(express.json());

// products

app.get("/products", async (req, res) => {
  res.json(await catalog.getAll());
});

// must be registered before /products/:id
app.get("/products/search", async (req, res) => {
  res.json(await catalog.search(req.query.q));
});

app.get("/products/:id", async (req, res) => {
  res.json(await catalog.getById(req.params.id));
});

// cart

app.get("/cart", (req, res) => {
  res.json(cart.list());
});

app.get("/cart/summary", (req, res) => {
  res.json(cart.summary());
});

app.post("/cart", async (req, res) => {
  const { productId, quantity = 1 } = req.body ?? {};
  const product = await catalog.getById(productId);
  res.status(201).json(cart.add(product, quantity));
});

app.put("/cart/:id", (req, res) => {
  res.json(cart.setQuantity(req.params.id, req.body?.quantity));
});

app.delete("/cart/:id", (req, res) => {
  cart.remove(req.params.id);
  res.sendStatus(204);
});

app.delete("/cart", (req, res) => {
  cart.empty();
  res.sendStatus(204);
});

app.use((req) => {
  throw new HttpError(404, `No route for ${req.method} ${req.path}`);
});

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`API ready at http://localhost:${PORT}`);
  catalog.getAll().then(
    (items) => console.log(`Catalog has ${items.length} products`),
    (err) => console.error(err.message)
  );
});
