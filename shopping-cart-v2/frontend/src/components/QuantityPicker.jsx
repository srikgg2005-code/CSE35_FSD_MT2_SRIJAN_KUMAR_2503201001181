export default function QuantityPicker({ value, max, onChange, name, disabled }) {
  return (
    <div className="picker">
      <button
        disabled={disabled || value <= 1}
        onClick={() => onChange(value - 1)}
        aria-label={`One less ${name}`}
      >
        −
      </button>
      <output>{value}</output>
      <button
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
        aria-label={`One more ${name}`}
      >
        +
      </button>
    </div>
  );
}
