import Coupon from "../cart/Coupon";
import Button from "../ui/Button";
import CheckoutProduct from "./CheckoutProduct";

export default function CheckoutOrder({products,handlePlaceOrder}){
    const subtotal = products.reduce((acc, product) => acc + product.price * product.quantity, 0);
    
    const shipping = 0;
    const total = subtotal + shipping;  
    

    
    
    return(
        <div>
            <ul className="products flex flex-col gap-[32px] mb-[32px]">
                {products.map((product)=>(
                    <CheckoutProduct key={product.id} product={product} />
                ))}
            </ul>
            <div className="flex justify-between border-b border-gray-300 pb-3 mb-2">
        <span className="font-poppins text-sm">Subtotal:</span>
        <span className="font-poppins text-sm">
          ${subtotal.toFixed(2)}
        </span>
      </div>

      {/* Shipping */}
      <div className="flex justify-between border-b border-gray-300 pb-3 mb-2">
        <span className="font-poppins text-sm">Shipping:</span>
        <span className="font-poppins text-sm">Free</span>
      </div>

      {/* Total */}
      <div className="flex justify-between mb-2">
        <span className="font-poppins font-medium">Total:</span>
        <span className="font-poppins font-medium">
          ${total.toFixed(2)}
        </span>
      </div>
      <Coupon/>
      <Button 
      text="Place Order" 
      isBtn 
      className="mt-[20px]"
      onClick={()=>handlePlaceOrder(total)}
      />
        </div>
    )
}