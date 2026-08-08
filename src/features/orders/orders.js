import { createSlice } from "@reduxjs/toolkit"
const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]")

const initialState={
orders:savedOrders || []
}

const OrdersSlice = createSlice({
    name:"orders",
    initialState,
    reducers:{
    placeOrder:(state,action)=>{
        const newOrder = action.payload
        state.orders.push(newOrder)
        localStorage.setItem("orders",JSON.stringify(state.orders))
    }
}
})




export const {placeOrder} = OrdersSlice.actions
export const selectOrdercounter = (state)=>state.orders.orders.length
export const selectOrders = (state)=>state.orders.orders
export default OrdersSlice.reducer