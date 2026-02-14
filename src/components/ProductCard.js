import "./ProductCard.css";

function ProductCard({ name, price, image, inStock }) {
  return (
    <div className="card">
      <img src={image} alt={name} className="product-image" />
      <h2>{name}</h2>
      <p className="price">${price}</p>

      {inStock ? (
        <span className="in-stock">In Stock</span>
      ) : (
        <span className="out-stock">Out of Stock</span>
      )}
    </div>
  );
}

export default ProductCard;
