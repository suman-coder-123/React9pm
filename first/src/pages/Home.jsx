// import { Link, useNavigate } from "react-router-dom"


// const Home = () => {

//   const navigate = useNavigate();


//   function gotoabout() {
//     navigate("/about");
//   }
//   return (
//     <>
   
//     <div className="main">
//      <h1>Welcome to Van hang huwe</h1>

// <button onClick={gotoabout}> Go TO About page </button>

// <Link to="/addStudent"> Add Student  </Link>
//     </div>
    
//     </>
//   )
// }

// export default Home
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import products from "../data/Product"
import { useState } from "react"

const Home = () => {

  // const [searchParams , setSearchParams] = useSearchParams();

  // const category = searchParams.get("category");

  // const filterProduct = category ? products.filter((product) => product.category === category) : products;

  // const handleFilter = (value) => {
  //   if (value === "all") {
  //     setSearchParams({})
  //   } else {
  //     setSearchParams({category : value});
  //   }
  // }


  const [ Selected , setSelected] = useState("All");
  const [ sortOrder , setSortOrder] = useState("default");
  const [ search , setSearch ] = useState("");




  const filteredProduct = Selected === "All" ? products : products.filter((product) => {
    return product.category === Selected
  });

  const searchProduct = filteredProduct.filter((product) => {
    return product.name.toLowerCase().includes(search.toLowerCase());
  });


  const sortedProduct = [...searchProduct].sort((a, b) => { 
    if (sortOrder === "lowtohigh") {
      return a.price - b.price;
    }
    if (sortOrder === "hightolow") {
      return b.price - a.price;
    }
    return 0;
  });

  return (
    <div>
      <Navbar />


      <h2>Our Products </h2>
{/* 
      <button onClick={() => handleFilter("all")}>All</button>
      <button onClick={() => handleFilter("Electronics")}>Electronics</button>
      <button onClick={() => handleFilter("Fashion")}>Fashion</button>
      <button onClick={() => handleFilter("Accessories")}>Accessories</button> */}


      <input type="search" placeholder="search product ..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <button onClick={() => setSelected("All")}>All</button>
      <button onClick={() => setSelected("Electronics")}>Electronics</button>
      <button onClick={() => setSelected("Fashion")}>Fashion</button>
      <button onClick={() => setSelected("Accessories")}>Accessories</button>

      <hr />
      <h3>Selected Category : {setSelected || "All"}</h3>

      <hr />

      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="default">Default Sorting</option>
        <option value="lowtohigh">Low to High</option>
        <option value="hightolow">High to Low</option>
      </select>


      <div className="flex justify-between gap-4 flex-wrap "> 
        {sortedProduct.map((product) => (
          <Link to={`/product/${product.id}`}
          key={product.id}
          >
            <div className="w-90  ">
              <img className="w-70 h-70" src={product.image} alt={product.name} />
              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <p>{product.rating}</p>
              <h2>$ {product.price}</h2>
              <button>view details </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
