import React, { useState }from 'react';
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
const productData = [
  {
    id:1,
    name: "Stylish Beige Handbag",
    price : 1999,
    category :"Category A",
    rating : 4.4,
    image :"https://th.bing.com/th/id/OIP.aI_dTFfBEuc4ChwG6aiZlQHaE7?w=146&h=108&c=7&bgcl=49189f&r=0&o=6&cb=12&dpr=1.3&pid=13.1",
   },
   {
     id:2,
    name: "Leather Handbag",
    price : 1599,
    category :"Category B",
    rating : 4.9,
    image : "https://th.bing.com/th/id/OIP.x3fNlqkDlgJuNSa6JE_WqwHaE8?w=146&h=108&c=7&bgcl=9bf622&r=0&o=6&cb=12&dpr=1.3&pid=13.1",
  },
  {
      id:3,
    name: "Brown Leather Handbag",
    price : 1599,
    category :"Category c",
    rating : 4.3,
    image : "https://tse2.mm.bing.net/th/id/OIP.3LxbZl_YA9PvwOV7zTTwPgHaJ0?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id:4,
    name: "Stylish Black Handbag",
    price : 1289,
    category :"Category D",
    rating : 3.9,
    image : "https://th.bing.com/th/id/OIP.U8fyic1D5TpodRp0H7hCxgHaEo?w=158&h=108&c=7&bgcl=bde78a&r=0&o=6&cb=12&dpr=1.3&pid=13.1",
  },
];

export default function App() {
const [products,setProducts ] = useState(productData);
const [search,setSearch] = useState("");
const [category,setCategory] = useState("All");
const [sort,setSort] = useState("");
  
const filteredProducts = products
.filter((p)=>
  p.name.toLowerCase().includes(search.toLowerCase())
)
.filter((p)=>(category === "All" ? true : p.category === category))
.sort((a,b) => {
  if(sort === "low") return a.price - b.price;
  if(sort === "high") return b.price - a.price;
  if(sort === "rating") return b.rating - a.rating;
  return 0;
});

 return(
  <div className="min-h-screen bg-gray-100">

          <Navbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <ProductList products={filteredProducts} />
  </div>
 );

}

