import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {products.length > 0 ? (
        products.map((item) => <ProductCard key={item.id} item={item} />)
      ) : (
        <p class="text-center text-gray-500 col-span-full">No products found.</p>
      )}
    </div>
  );
}
