import { useEffect, useState } from "react";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../format";
import { http } from "../http";
import Dialog from "./Dialog";
import QuantityPicker from "./QuantityPicker";

export default function ProductDialog({ id, onClose, onAdded }) {
  const { add, saving, error } = useCart();
  const [product, setProduct] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    http("GET", `/products/${id}`)
      .then(setProduct)
      .catch((err) => setLoadError(err.message));
  }, [id]);

  async function handleAdd() {
    const saved = await add(product.id, quantity);
    if (saved) onAdded();
  }

  return (
    <Dialog className="product-dialog" label="Product details" onClose={onClose}>
      {!product && <p className="info">{loadError || "Loading..."}</p>}

      {product && (
        <div className="product">
          <img src={product.images[0] ?? product.thumbnail} alt={product.title} />
          <div>
            <h2>{product.title}</h2>
            <p className="product-price">{formatPrice(product.price)}</p>
            <p>{product.description}</p>
            <ul className="facts">
              {product.brand && <li>Made by {product.brand}</li>}
              <li>Rated {product.rating} out of 5</li>
              <li>{product.stock} in stock</li>
              <li>{product.shippingInformation}</li>
            </ul>

            <div className="buy">
              <QuantityPicker
                value={quantity}
                max={product.stock}
                onChange={setQuantity}
                name={product.title}
              />
              <button
                className="primary"
                disabled={saving || product.stock === 0}
                onClick={handleAdd}
              >
                {product.stock === 0 ? "Sold out" : "Add to cart"}
              </button>
            </div>
            {error && <p className="error-text">{error}</p>}
          </div>
        </div>
      )}
    </Dialog>
  );
}
