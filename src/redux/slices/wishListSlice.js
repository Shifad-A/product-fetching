import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:{
        items:[]
    },
    reducers:{
        // action
        // add to wishlist
        addToWishlist(state,action){
            const product =action.payload
            const existingproduct=state.items.find((item)=>item.id===product.id)
            if (existingproduct){
                alert('product alredy existing...')
        }else{
            state.items.push(product)
            alert("product added successfully")
        }
        }
    }
})
export const {addToWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer