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

const Home = () => {
  return (
    <div>
      <Navbar />


      <h2>Our Products </h2>

      <div> 
        {products.map((product) => (
          <Link to={`/product/${product.id}`}
          key={product.id}
          >
            <div>
              <img src={product.image} alt={product.name} />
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
