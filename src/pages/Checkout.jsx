import { useDispatch, useSelector } from "react-redux";
import Billingform from "../components/checkout/BillingForm";
import  Container  from "../components/Container";
import { selectCartItems } from "../features/cart/cart";
import CheckoutOrder from "../components/checkout/CheckoutOrder";
import { useEffect, useState } from "react";
import { placeOrder } from "../features/orders/orders";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { selectIsLoggedIn } from "../features/auth/auth";
import { clearCart } from "../features/cart/cart";

export default function Checkout() {
    const navigate = useNavigate()
    const isloggedin = useSelector(selectIsLoggedIn)
    useEffect(()=>{
    if(!isloggedin){
        toast.error("Please Login First")

        setTimeout(() => {
            navigate("/register")
        }, 1500)
    }
},[isloggedin])

    const products = useSelector(selectCartItems)
    const dispatch = useDispatch()
    const [billingData,setBillingData] = useState({
        firstName:"",
        lastName:"",
        street:"",
        apartment:"",
        city:"",
        phone:"",
        email:"",
        
    })
    
function validateOrder(){
    return (
        billingData.city &&
        billingData.email &&
        billingData.firstName &&
        billingData.lastName &&
        billingData.phone &&
        billingData.street
    )
}

    function handlePlaceOrder(total){
      const date = new Date().toISOString()
      const id = Math.random(0,100)
      const orderData = {
        products,
        total,
        billingData,
        date,
        orderId:`#${id}`
      }
      const toastId = toast.loading("Placing order..."); // 🔄 loading
      if(!validateOrder){
        return
      }
  setTimeout(() => {
    dispatch(placeOrder(orderData))
    toast.success("Order placed successfully!", {
        id: toastId, 
    });
    
    setTimeout(()=>{
        dispatch(clearCart())
        navigate("/")
    },1500)

  }, 2000);
    }

    return(
        <Container>
            <h1 className="font-inter font-medium text-[36px] tracking-[0.04em] leading-[30px] mt-[90px] mb-[50px]">Billing Details</h1>
            <div className="details flex justify-between">
                <Billingform billingData={billingData} setBillingData={setBillingData}/>
                <CheckoutOrder products={products} handlePlaceOrder={handlePlaceOrder}/>
            </div>
        </Container>
    )
}