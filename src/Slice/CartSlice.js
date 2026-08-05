import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    Cart: []
}
export const CartSlice = createSlice({
    name: "CartData",
    initialState,
    reducers: {
        AddintoCartFavourites: (state, actions) => {
            const { id, name, image, count,price } = actions.payload;
            const existingItem = state.Cart.find((item) => item.id === id);
            if (existingItem) {
                existingItem.count += count;
            } else {
                state.Cart.push({ id, name, image, count,price });
            }
        },
        Increasecount:(state,actions)=>{
            console.log(actions.payload);
            const item=state.Cart.find((item)=>item.id===actions.payload);
            item.count +=1;
        },
         Decreasecount:(state,actions)=>{
            console.log(actions.payload);
            const item=state.Cart.find((item)=>item.id===actions.payload);
            item.count -=1;
        }
        ,
         Deleteproduct:(state,actions)=>{
            console.log(actions.payload);
            state.Cart=state.Cart.filter((prod)=>prod.id!==actions.payload)
        },
        ClearCart:(state,actions)=>{
            state.Cart=[];
        }


    }
})
export const { AddintoCartFavourites,Increasecount,Decreasecount,Deleteproduct,ClearCart } = CartSlice.actions;
export default CartSlice.reducer