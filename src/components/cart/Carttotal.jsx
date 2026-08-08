import { useSelector } from "react-redux";
import Button from "../ui/Button";
import { selectCartItems } from "../../features/cart/cart";

export default function Carttotal(){
   const items = useSelector(selectCartItems)
   const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
   const shipping =0
   const total = subtotal + shipping
    return(
<div className="w-[400px] border-[1.5px] border-black p-6 flex flex-col gap-5 rounded-sm">

      {/* Title */}
      <h2 className="font-poppins text-[20px] font-medium">
        Cart Total
      </h2>

      {/* Subtotal */}
      <div className="flex justify-between border-b border-gray-300 pb-3">
        <span className="font-poppins text-sm">Subtotal:</span>
        <span className="font-poppins text-sm">
          ${subtotal.toFixed(2)}
        </span>
      </div>

      {/* Shipping */}
      <div className="flex justify-between border-b border-gray-300 pb-3">
        <span className="font-poppins text-sm">Shipping:</span>
        <span className="font-poppins text-sm">Free</span>
      </div>

      {/* Total */}
      <div className="flex justify-between">
        <span className="font-poppins font-medium">Total:</span>
        <span className="font-poppins font-medium">
          ${total.toFixed(2)}
        </span>
      </div>

      {/* Button */}
      <Button  text="Proceed to checkout" path="/checkout"/>
    </div>
    )
}