import { useState } from "react";
import { useCart } from "./cart/CartContext";
import CartDrawer from "./cart/CartDrawer";
import Header from "./components/Header";
import ProductDialog from "./components/ProductDialog";
import Screenshots from "./components/Screenshots";
import Shop from "./components/Shop";

export default function App() {
  const { error, dismissError } = useCart();
  const [page, setPage] = useState("shop");
  const [search, setSearch] = useState("");
  const [openProductId, setOpenProductId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  function handleSearch(text) {
    setSearch(text);
    setPage("shop");
  }

  return (
    <>
      <Header
        page={page}
        onNavigate={setPage}
        search={search}
        onSearch={handleSearch}
        onOpenCart={() => setCartOpen(true)}
      />

      {page === "shop" ? (
        <Shop search={search} onOpenProduct={setOpenProductId} />
      ) : (
        <Screenshots />
      )}

      {error && (
        <div className="error-bar" role="alert">
          {error}
          <button onClick={dismissError}>Dismiss</button>
        </div>
      )}

      {openProductId !== null && (
        <ProductDialog
          id={openProductId}
          onClose={() => setOpenProductId(null)}
          onAdded={() => {
            setOpenProductId(null);
            setCartOpen(true);
          }}
        />
      )}

      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  );
}
