import { AiOutlineShoppingCart } from 'react-icons/ai'
import { Heart, Trash2 } from 'lucide-react'
import { useDispatch,useSelector } from "react-redux"
import { addToCart, selectCartItems } from "../../src/features/cart/cart"
import { Check } from 'lucide-react'
import { addtoWhishlist, selectItems ,removeFromWhishlist} from "../../src/features/wishlist/wishlist"
import { selectIsLoggedIn } from "../../src/features/auth/auth"
import Link from 'next/link'


export default function Productcard({ product ,showdelete=false,showheart=false,onClickTrash}) {
  // if (!product) return null
  const isloggedin = useSelector(selectIsLoggedIn)
  const whishlistItems = useSelector(selectItems)
  const isInwhishlist = whishlistItems.some(item=>item.id === product.id)
  const trashIcon = (<div className="bg-transparent">
    <Trash2 
  size={24} 
  
  className="absolute top-0 right-0 cursor-pointer hover:text-[#DB4444]"
  onClick={()=>onClickTrash(product.id)}
  />
  </div>)
  const heartIcon = <Heart 
  size={24} 
  className={`absolute top-0 right-0 cursor-pointer hover:text-[#DB4444] ${isInwhishlist ? "fill-[#DB4444] text-[#DB4444]" : "bg-white"}`}
  onClick={()=>handleToggleWhishlist(product)}
  // color={isInwhishlist ? "#DB4444" : "#FFFFFF"}
  />

  const dispatch = useDispatch()
  const cart = useSelector(selectCartItems)
  const isAdded = cart.some((item)=>item.id === product.id)
  const addToCartbtn = <><AiOutlineShoppingCart color="white" size={20} />
          Add To Cart</>

 const addedToCartbtn = (
  <>
    <Check color="#00B307" size={20} />
    Added To Cart
  </>
)

  function handleAddToCart(product){
    if(isAdded) return
    dispatch(addToCart(product))
  }
  function handleToggleWhishlist(product){
    if(isInwhishlist){
      dispatch(removeFromWhishlist(product.id))
    }else{
      dispatch(addtoWhishlist(product))
    }
  }

  return (
    <div className="product_card max-w-[270px] flex flex-col gap-2 group">

  
      <div className="relative overflow-hidden rounded bg-gray-100">
        <Link href={`/products/${product.id}`}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-[180px] object-contain"
          />
        </Link>
        {showdelete && trashIcon}
        {(showheart && isloggedin) && heartIcon}
        <button 
        className="absolute bottom-0 left-0 w-full flex justify-center items-center gap-2 py-3 bg-black text-white font-poppins text-[12px] cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={()=>handleAddToCart(product)}
        >
          {isAdded?addedToCartbtn:addToCartbtn}
        </button>
      </div>

      <div className="details">
        <p className="font-poppins font-medium leading-6">{product.title}</p>
        <p className="text-[#DB4444] font-poppins font-medium">${product.price}</p>
      </div>

    </div>
  )
}