import { useSelector } from "react-redux"
import { selectCartItems } from "../../features/cart/cart"
import CartRow from "./CartRow"

export default function CartTable() {
  const products = useSelector(selectCartItems)

  return (
    <table className="w-full">
      
      <thead>
        <tr className="border-b border-gray-200 shadow-sm">
          <th className="text-left font-poppins font-normal py-4">Product</th>
          <th className="text-left font-poppins font-normal py-4">Price</th>
          <th className="text-left font-poppins font-normal py-4">Quantity</th>
          <th className="text-left font-poppins font-normal py-4">Subtotal</th>
        </tr>
      </thead>

      <tbody>
        {products.map(product => (
          <CartRow key={product.id} product={product} />
        ))}
      </tbody>

    </table>
  )
}