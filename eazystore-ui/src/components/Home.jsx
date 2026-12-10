import PageHeading from "./PageHeading";
import ProductListings from "./ProductListings";
import products from "../data/products";
export default function Home() {
  return (
    <div className="home-container">
        <PageHeading title="PageHeading - PageTitle" >
            Home - PageHeading - PageTitle
        </PageHeading>
        <ProductListings products={products} />
    </div>
  )
}
