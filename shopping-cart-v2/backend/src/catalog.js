import { HttpError } from "./httpError.js";

const SOURCE = "https://dummyjson.com/products?limit=0";

// holds the promise, so requests that arrive together share one download
let catalog = null;

async function download() {
  const res = await fetch(SOURCE, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`DummyJSON answered ${res.status}`);
  const { products } = await res.json();
  return new Map(products.map((product) => [product.id, product]));
}

async function load() {
  catalog ??= download();
  try {
    return await catalog;
  } catch (err) {
    catalog = null; // try again on the next request
    throw new HttpError(502, `Products are unavailable: ${err.message}`);
  }
}

export async function getAll() {
  const products = await load();
  return [...products.values()];
}

export async function getById(id) {
  const products = await load();
  const product = products.get(Number(id));
  if (!product) throw new HttpError(404, "That product does not exist");
  return product;
}

export async function search(term = "") {
  const words = String(term).toLowerCase().split(/\s+/).filter(Boolean);
  const products = await getAll();

  // every word has to appear somewhere in the product
  return products.filter((product) => {
    const text = [product.title, product.brand, product.category, product.description]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
