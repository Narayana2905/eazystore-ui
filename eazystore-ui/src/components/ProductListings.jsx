import ProductCard from "./ProductCard";

export default function ProductListings({products}) {
  return (
    <div className="product-listings-container">
        <div className="product-listings-grid">
            {products.length > 0 ? (
                products.map((product) => (
                    <ProductCard key={product.productid} product={product} />
                ))
            ) : (
                <p className="product-listings-empty">No products found.</p>
            )}
        </div>
    </div>
  )
}
