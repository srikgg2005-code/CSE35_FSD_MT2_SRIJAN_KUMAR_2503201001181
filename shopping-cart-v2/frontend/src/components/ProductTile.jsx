import { useCart } from "../cart/CartContext";
import { formatPrice } from "../format";

export default function ProductTile({ product, onOpen }) {
  const { items, saving, add } = useCart();
  const inCart = items.find((item) => item.id === product.id)?.quantity ?? 0;
  const soldOut = inCart >= product.stock;

  return (
    <li className="tile">
      <button className="tile-open" onClick={onOpen}>
        <img src={product.thumbnail} alt="" loading="lazy" />
        <span className="tile-title">{product.title}</span>
      </button>
      <span className="tile-price">{formatPrice(product.price)}</span>
      <button
        className="tile-add"
        disabled={saving || soldOut}
        onClick={() => add(product.id, 1)}
        aria-label={`Add ${product.title} to cart, ${inCart} in cart`}
      >
        {inCart || "+"}
      </button>
    </li>
  );
}
