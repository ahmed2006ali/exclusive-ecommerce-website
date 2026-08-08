import { createSlice } from "@reduxjs/toolkit";
const savedItems = JSON.parse(localStorage.getItem("cartItems"))

const initialState ={
items:savedItems || []
}

const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:{
        addToCart:(state,action)=>{
            const product = action.payload
            const existingItem = state.items.find((item)=>item.id === product.id)
            if(existingItem){
                existingItem.quantity +=1
            }else{
                state.items.push({
                    ...product,
                    quantity:1
                })
                localStorage.setItem("cartItems",JSON.stringify(state.items))
            }
        },
        removeFromCart:(state,action)=>{
            const id = action.payload
            state.items=state.items.filter((item)=>item.id!==id)
            localStorage.setItem("cartItems",JSON.stringify(state.items))

        },
        increaseQuantity:(state,action)=>{
            const id = action.payload;
            const item = state.items.find((item)=>item.id ===id)
            if(item){
                item.quantity +=1
                localStorage.setItem("cartItems",JSON.stringify(state.items))
            }
            
        },
        decreaseQuantity:(state,action)=>{
            const id = action.payload;
            const item=state.items.find((item)=>item.id === id)
            if(item){
                if(item.quantity>1){
                    item.quantity-=1
                }else{
                    state.items=state.items.filter((item)=>item.id!==id)
                    localStorage.setItem("cartItems",JSON.stringify(state.items))
                }
            }
        },
        updateQuantity:(state,action)=>{
            const {id,quantity} = action.payload
            const item = state.items.find((item)=>item.id ===id)
            if(item){
                item.quantity = quantity
                localStorage.setItem("cartItems",JSON.stringify(state.items))
            }
        },
        clearCart:(state)=>{
            state.items=[]
            localStorage.setItem("cartItems",JSON.stringify(state.items))
        }
    }
})
export const {  
  addToCart,  
  removeFromCart,  
  increaseQuantity,  
  decreaseQuantity,  
  clearCart,
  updateQuantity
} = cartSlice.actions;

export const selectCartItems = (state) =>state.cart.items
export const selectCartCount = (state)=>state.cart.items.length

export default cartSlice.reducer;