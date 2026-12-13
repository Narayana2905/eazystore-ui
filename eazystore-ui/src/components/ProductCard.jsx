import Price from "./Price";
import { Link } from "react-router-dom";
export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.productid}`} state = {{product}}  className="w-72 rounded-md mx-auto border border-gray-300 flex flex-col shadow-md overflow-hidden transition-transform duration-300 bg-white hover:scale-105">
      <div className="relative w-full h-72 border-b border-gray-300 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col justify-between flex-1">
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-gray-600">{product.description}</p>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2">
            <Price currency="$" price={product.price} />
          </div>
        </div>
      </div>
    </Link>
  );
}
