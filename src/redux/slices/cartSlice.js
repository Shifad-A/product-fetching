import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
  },
  reducers: {
    // action
    // add to wishlist
    addToCart(state, action) {
      const product = action.payload;
      const existingproduct = state.items.find(
        (item) => item.id === product.id,
      );
      if (existingproduct) {
        alert("product alredy existing...");
      } else {
        state.items.push({
          ...product,
          quantity: 1,
          totalPrice: product.price,
        });
        alert("product added successfully");
      }
    },
    deleteFromCart(state, action) {
      const productId = action.payload;
      return {
        ...state,
        items: state.items.filter((item) => item.id !== productId),
      };
    },
    incrementQuantity(state,action){
        const product=action.payload
        const existingProduct=state.items.find(item=>item.id==product.id)
        existingProduct.quantity++
        existingProduct.totalPrice=existingProduct.quantity*existingProduct.price  
    },
    decrementQuantity(state,action){
        const product=action.payload
        const existingProduct=state.items.find(item=>item.id==product.id)
        if(existingProduct.quantity>1){
            existingProduct.quantity--
        
        existingProduct.totalPrice=existingProduct.quantity*existingProduct.price  
        }else{
            return {
        ...state,
        items: state.items.filter((item) => item.id !== product.id),
      };
        }
    }
  },
});
export const { addToCart, deleteFromCart,incrementQuantity,decrementQuantity } = cartSlice.actions;
export default cartSlice.reducer;
