
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <h3>{product.title}</h3>

      <p className="price">
        ${product.price.toFixed(2)}
      </p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <Link
        to={`/product/${product.id}`}
        className="details-link"
      >
        View Details
      </Link>
    </div>
  );
}

export default ProductCard;
