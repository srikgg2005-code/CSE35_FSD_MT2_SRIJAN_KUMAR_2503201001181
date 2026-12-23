import { formatCategory } from "../format";

export default function CategoryMenu({ counts, total, selected, onSelect }) {
  const entries = [["all", total], ...Object.entries(counts)];

  return (
    <nav className="categories" aria-label="Categories">
      {entries.map(([category, count]) => (
        <button
          key={category}
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          <span>{formatCategory(category)}</span>
          <small>{count}</small>
        </button>
      ))}
    </nav>
  );
}
