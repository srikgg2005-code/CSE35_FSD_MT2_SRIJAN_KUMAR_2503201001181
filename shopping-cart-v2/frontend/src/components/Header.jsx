import { useCart } from "../cart/CartContext";
import { formatPrice } from "../format";

export default function Header({ page, onNavigate, search, onSearch, onOpenCart }) {
  const { summary } = useCart();

  return (
    <header className="header">
      <button className="brand" onClick={() => onNavigate("shop")}>
        Basket
      </button>

      <input
        className="search-box"
        type="search"
        placeholder="What are you looking for?"
        aria-label="Search products"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <button
        className="text-button"
        aria-current={page === "screenshots" ? "page" : undefined}
        onClick={() => onNavigate("screenshots")}
      >
        Screenshots
      </button>

      <button
        className="cart-button"
        onClick={onOpenCart}
        aria-label={`Open cart, ${summary.units} items`}
      >
        <span className="cart-units">{summary.units}</span>
        {formatPrice(summary.total)}
      </button>
    </header>
  );
}
