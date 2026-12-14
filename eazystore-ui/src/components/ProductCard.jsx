import { Link } from "react-router-dom";
import Price from "./Price";

import { useCart } from "../store/cart-context.jsx";

export default function ProductCard({ product }) {
  // const {addToCart} = useContext(CartContext);
  const { addToCart } = useCart();

  const addProductToCart = (product) => {
    addToCart(product);
  };
  return (
    <div className="w-72 rounded-md mx-auto border border-gray-300 flex flex-col shadow-md overflow-hidden transition-transform duration-300 bg-white hover:scale-105">
      <Link
        to={`/products/${product.productId}`}
        state={{ product }}
        className="relative w-full h-72 border-b border-gray-300 overflow-hidden"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </Link>
      <div className="p-4 flex flex-col justify-between flex-1">
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-gray-600">{product.description}</p>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2">
            <Price currency="$" price={product.price} />
          </div>
          <button
            onClick={() => {
              addToCart(product, 1);
            }}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
