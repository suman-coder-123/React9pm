// import { useState } from "react"

// const ProductCard = ({product}) => {

//     const [isHover , setIsHover] = useState(false);
//   return (
//     <div 
//     onMouseEnter={() => setIsHover(true)}
//     onMouseLeave={() => setIsHover(false)}

//     >
//       <div>
//         <img src={isHover ? product.hoverImage : product.image} alt={product.name} />
//       </div>

//       <div>
//         <span>{product.category}</span>
//         <h3>{product.name}</h3>
//         <p>{product.description}</p>
//         <div>
//             ⭐{product.rating}
//         </div>
//         <div>
//             <h3>${product.price}</h3>
//             <del>${product.oldPrice}</del>
//         </div>

//         <button>Add to cart </button>
//       </div>
//     </div>
//   )
// }

// export default ProductCard
