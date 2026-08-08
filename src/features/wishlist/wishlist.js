    import { createSlice } from "@reduxjs/toolkit"

    const savedProducts = JSON.parse(localStorage.getItem("whishlist"))
    const initialState={
    items:savedProducts || []
    }


    const whishlistSlice = createSlice({
        name:"whishlist",
        initialState,
        reducers:{
            addtoWhishlist:(state,action)=>{
                const newItem = action.payload;
                // Check if the item already exists in the wishlist
                const isExist = state.items.find((item)=>item.id === newItem.id)
                if(isExist) {
                    console.log('Product Already in Whishlist');
                    return
                }
                state.items.push(newItem)
                localStorage.setItem("whishlist",JSON.stringify(state.items))
            },
            removeFromWhishlist:(state,action)=>{
                const id = action.payload
                state.items = state.items.filter((item)=>item.id !== id)
                localStorage.setItem("whishlist",JSON.stringify(state.items))
            },
        }
    })

    export const {addtoWhishlist,removeFromWhishlist} = whishlistSlice.actions
    export const selectItems = (state)=>state.whishlist.items
    export const selectItemsCounter = (state)=>state.whishlist.items.length
    export default whishlistSlice.reducer