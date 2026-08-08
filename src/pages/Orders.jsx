import { useSelector } from "react-redux";
import Container from "../components/Container";
import {selectOrdercounter, selectOrders} from "../features/orders/orders"
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function Orders(){
    const navigate = useNavigate()
    const counter = useSelector(selectOrdercounter)
    const orders = useSelector(selectOrders)
    useEffect(()=>{
        if(counter===0){
            navigate("/home")
        }
    },[counter])
    return(
        <Container>
            <h1 class="font-inter font-medium text-[36px] tracking-[0.04em] leading-[30px] mt-[90px] mb-[50px]">My Orders</h1>
            {orders.map((order,index)=>(
            <div key={order.index} className="mb-2">
                <p>OrderId:{order.orderId}</p>
                <p>Total Price:{order.total}</p>
            </div>))}
        </Container>
    )
}