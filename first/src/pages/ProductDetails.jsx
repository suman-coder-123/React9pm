import { useParams } from "react-router-dom"
import products from "../data/Product";
import { Link } from "react-router-dom";

const ProductDetails = () => {

    const {id} = useParams();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <div>
                <h1>product not found</h1>
                <Link to="/"> go back to home </Link>
            </div>
        );
    }
  return (
    <div>
      <Link to="/"> Back to Product </Link>

      <div>
        <img src={product.image} alt="" />

        {/* <div>
            {product.images.map((image) => (
                <img  src={image} 
                />
            ) )}
        </div> */}

        <p>{product.category}</p>
        <h1>{product.name}</h1>
        <p>{product.price}</p>
        <button>add to cart </button>
      </div>
    </div>
  )
}

export default ProductDetails
