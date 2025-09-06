
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg shadow p-4">
      <img
        src={`http://localhost:5000${product.images[0]}`}
        alt={product.title}
        className="h-40 w-full object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{product.title}</h2>
      <p className="text-green-700 font-semibold">₹{product.price}</p>
      <Link to={`/products/${product._id}`} className="text-blue-500">
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;

