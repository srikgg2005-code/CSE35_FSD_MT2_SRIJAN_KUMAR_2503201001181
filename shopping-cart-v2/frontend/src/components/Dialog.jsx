import { useEffect, useRef } from "react";

// wraps the native <dialog>, which handles Escape and keyboard focus for us
export default function Dialog({ className, label, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  function closeOnBackdrop(event) {
    if (event.target === ref.current) ref.current.close();
  }

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="dialog-body">
        <button className="dialog-close" onClick={() => ref.current.close()}>
          Close
        </button>
        {children}
      </div>
    </dialog>
  );
}
