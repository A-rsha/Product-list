import React from "react";

export default function ProductCard({ item }) {
  const handleAddToCart = () => {
    console.log(`${item.name} added to cart`);
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center">
      <img src={item.image} alt={item.name} className="w-full h-40 object-cover rounded" />
      <h2 className="font-bold text-lg mt-2">{item.name}</h2>
      <p className="text-gray-500">{item.category}</p>
      <p className="text-green-600 font-semibold">₹{item.price}</p>
      <p className="text-yellow-500">⭐ {item.rating}</p>
      <button
        onClick={handleAddToCart}
        className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

