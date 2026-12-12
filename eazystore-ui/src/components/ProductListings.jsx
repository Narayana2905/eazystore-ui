import DropDown from "./DropDown";
import ProductCard from "./ProductCard";
import SearchBox from "./SearchBox";
import React from "react";

export default function ProductListings({ products }) {
  const [searchText, setSearchText] = React.useState("");
  const [sortOption, setSortOption] = React.useState("Popularity");

  const filteredAndSortedProducts = React.useMemo(() => {
    if(!Array.isArray(products)){
        return [];
    }
    let filteredProducts = products
            .filter((product) =>
              product.name.toLowerCase().includes(searchText.toLowerCase()) ||
              product.description.toLowerCase().includes(searchText.toLowerCase()),
            );
            return filteredProducts.slice()
            .sort((a,b)=>{
                if(sortOption === "Price Low to High"){
                    return a.price - b.price;
                } else if(sortOption === "Price High to Low"){
                    return b.price - a.price;
                } else if(sortOption === "Popularity"){
                    return b.popularity - a.popularity;
                }
                return 0;
            });
  }, [searchText, sortOption]);
  function handleSearchChange(value) {
    // console.log("Search text changed:", event);
    setSearchText(value);
  }
  function handleSortChange(value) {
    setSortOption(value);
  }
  const sortOptions = ["Popularity", "Price Low to High", "Price High to Low"];
  return (
    <div className="max-w-[1152px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12">
        <SearchBox
          label="Search Products"
          placeholder="Enter product name..."
          value={searchText}
          handleSearch={(value) => {
            handleSearchChange(value);
          }}
        />
        <DropDown
          label="Sort by"
          options={sortOptions}
          value={sortOption}
          handleSort = {(value)=>{handleSortChange(value)}}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 center">
        {filteredAndSortedProducts.length > 0 ? (
          filteredAndSortedProducts
            .map((product) => (
              <ProductCard key={product.productid} product={product} />
            ))
        ) : (
          <p className="text-center font-primary font-bold text-lg text-primary">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
