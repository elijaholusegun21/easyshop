// src/components/ProductCard.tsx
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { addToCart } from "../features/cart/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void; // optional callback from parent (Products page)
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // check auth the same way ProductDetails does
  const user = useSelector((state: RootState) => state.auth.user);

  const handleAddToCart = () => {
    if (!user) {
      // keep behavior consistent: redirect to login if not logged in
      navigate("/login");
      return;
    }

    if (onAddToCart) {
      // parent (Products) wants to show the success message; call it
      onAddToCart();
      return;
    }

    // fallback: dispatch directly
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    );
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transform transition duration-300">
      {/* Product Image */}
      <Link to={`/productDetails/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-56 w-full object-contain bg-gray-100 p-4"
        />
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {product.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-2 mt-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>

          {/* Add to Cart button with icon */}
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>

        {/* View Details link */}
        <Link
          to={`/productDetails/${product.id}`}
          className="block mt-3 text-sm text-blue-600 hover:underline"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
