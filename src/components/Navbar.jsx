import React from "react";

export default function Navbar({ search, setSearch, category, setCategory, sort, setSort }) {
  return (
    <nav className="bg-white shadow p-4 flex flex-wrap justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">🛍️ Product List</h1>

    
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded px-3 py-1 m-2"
      />

  
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border rounded px-3 py-1 m-2"
      >
        <option value="All">All Categories</option>
        <option value="Category A">Category A</option>
        <option value="Category B">Category B</option>
        <option value="Category C">Category C</option>
      </select>

    
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border rounded px-3 py-1 m-2"
      >
        <option value="">Sort</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    </nav>
  );
}
