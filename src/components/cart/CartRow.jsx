import { useDispatch } from "react-redux"
import { removeFromCart, updateQuantity } from "../../features/cart/cart"
import { XCircle } from "lucide-react"
import { NavLink } from "react-router-dom"

export default function CartRow({ product }) {
  const dispatch = useDispatch()

  return (
    <tr className="border-b border-gray-200">

      {/* Product */}
      <td className="py-6">
        <div className="flex items-center gap-4">
          <XCircle
            size={20}
            className="text-red-500 cursor-pointer shrink-0"
            onClick={() => dispatch(removeFromCart(product.id))}
          />
          <NavLink to={`/products/${product.id}`}><img src={product.thumbnail} alt={product.title} className="w-[50px] h-[50px] object-contain" /></NavLink>
          <p className="font-poppins text-sm">{product.title}</p>
        </div>
      </td>

      {/* Price */}
      <td className="py-6">
        <p className="font-poppins">${product.price}</p>
      </td>

      {/* Quantity */}
      <td className="py-6">
        <input
          type="number"
          min={1}
          value={product.quantity}
          onChange={(e) => dispatch(updateQuantity({ id: product.id, quantity: Number(e.target.value) }))}
          className="w-[70px] border border-gray-300 rounded px-2 py-1 text-center font-poppins"
        />
      </td>

      {/* Subtotal */}
      <td className="py-6">
        <p className="font-poppins">${(product.price * product.quantity).toFixed(2)}</p>
      </td>

    </tr>
  )
}