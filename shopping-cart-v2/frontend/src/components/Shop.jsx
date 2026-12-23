import { useState } from "react";
import { useProducts } from "../useProducts";
import CategoryMenu from "./CategoryMenu";
import ProductTile from "./ProductTile";

const sorters = {
  featured: null,
  cheapest: (a, b) => a.price - b.price,
  priciest: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

function countByCategory(products) {
  const counts = {};
  for (const { category } of products) {
    counts[category] = (counts[category] ?? 0) + 1;
  }
  return counts;
}

export default function Shop({ search, onOpenProduct }) {
  const { status, products, term, error } = useProducts(search);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  if (status === "loading") return <p className="info">Fetching products...</p>;
  if (status === "error") return <p className="info">{error}</p>;
  if (products.length === 0) {
    return <p className="info">Nothing found for "{term}". Try another word.</p>;
  }

  const counts = countByCategory(products);
  // a new search can leave the chosen category without any products
  const selected = counts[category] ? category : "all";

  let visible = products;
  if (selected !== "all") {
    visible = products.filter((product) => product.category === selected);
  }
  if (sorters[sort]) visible = visible.toSorted(sorters[sort]);

  return (
    <div className="shop">
      <CategoryMenu
        counts={counts}
        total={products.length}
        selected={selected}
        onSelect={setCategory}
      />

      <main>
        <div className="toolbar">
          <span>{visible.length} products</span>
          <label>
            Sort by{" "}
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="cheapest">Price, low to high</option>
              <option value="priciest">Price, high to low</option>
              <option value="rating">Best rated</option>
            </select>
          </label>
        </div>

        <ul className="tiles">
          {visible.map((product) => (
            <ProductTile
              key={product.id}
              product={product}
              onOpen={() => onOpenProduct(product.id)}
            />
          ))}
        </ul>
      </main>
    </div>
  );
}
