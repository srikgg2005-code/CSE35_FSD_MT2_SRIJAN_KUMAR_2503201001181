import Dialog from "../components/Dialog";
import QuantityPicker from "../components/QuantityPicker";
import { formatPrice } from "../format";
import { useCart } from "./CartContext";

export default function CartDrawer({ onClose }) {
  const { items, summary, saving, error, setQuantity, remove, empty } = useCart();

  return (
    <Dialog className="cart-drawer" label="Cart" onClose={onClose}>
      <h2>Your basket</h2>
      {error && <p className="error-text">{error}</p>}

      {items.length === 0 ? (
        <p className="info">It's empty. Add something from the shop.</p>
      ) : (
        <>
          <ul className="lines">
            {items.map((item) => (
              <li key={item.id} className="line">
                <img src={item.thumbnail} alt="" />
                <div>
                  <p className="line-title">{item.title}</p>
                  <QuantityPicker
                    value={item.quantity}
                    max={item.stock}
                    disabled={saving}
                    onChange={(quantity) => setQuantity(item.id, quantity)}
                    name={item.title}
                  />
                </div>
                <div className="line-end">
                  <span>{formatPrice(item.lineTotal)}</span>
                  <button
                    className="text-button"
                    disabled={saving}
                    onClick={() => remove(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <footer className="drawer-footer">
            <p>
              {summary.units} items from {summary.products} products
            </p>
            <p className="drawer-total">
              <span>Total</span>
              <span>{formatPrice(summary.total)}</span>
            </p>
            <button className="text-button" disabled={saving} onClick={empty}>
              Empty basket
            </button>
          </footer>
        </>
      )}
    </Dialog>
  );
}
