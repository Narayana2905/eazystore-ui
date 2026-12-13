import PageHeading from "./PageHeading";
import ProductListings from "./ProductListings";
import apiClient from "../apiClient";
import { useLoaderData } from "react-router-dom";
export default function Home() {
    const products = useLoaderData();  
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <PageHeading title="PageHeading - PageTitle">
        Home - PageHeading - PageTitle
      </PageHeading>
      <ProductListings products={products} />
    </div>
  );
}


export async function productsLoader() {
    try{
    const response = await apiClient.get("/products");
    return response.data;
  }
    catch (error) {
      throw new Response(error.message || "Failed to fetch products", { status: error.status || 500 });
    }
  };