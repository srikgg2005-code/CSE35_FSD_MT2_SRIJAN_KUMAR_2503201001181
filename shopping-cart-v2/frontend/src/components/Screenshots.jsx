const shots = [
  ["shop.png", "The shop with all products"],
  ["category.png", "Smartphones, cheapest first"],
  ["search.png", "Searching for phone"],
  ["product.png", "Product details"],
  ["cart.png", "The basket"],
  ["mobile-shop.png", "The shop on a phone"],
  ["mobile-cart.png", "The basket on a phone"],
];

export default function Screenshots() {
  return (
    <main className="gallery">
      <h1>Screenshots</h1>
      {shots.map(([file, caption]) => (
        <figure key={file} className={file.startsWith("mobile") ? "narrow" : ""}>
          <figcaption>{caption}</figcaption>
          <img src={`/screenshots/${file}`} alt={caption} />
        </figure>
      ))}
    </main>
  );
}
