import { createSlice } from "@reduxjs/toolkit";
const initialState={
   Favourities:[]
}
export const FavouriteSlice=createSlice({
    name:"Favourite",
    initialState,
    reducers:{
       addorremovevalue:(state,actions)=>{
        const {id,name,image,price}=actions.payload;
        const idexists=state.Favourities.some((item)=>item.id===id);
        if(idexists){
           state.Favourities=state.Favourities.filter((item)=>item.id!==id)
        }
        else{
            state.Favourities.push({id,name,image,price})
        }
       }
    }
})
export const {addorremovevalue}=FavouriteSlice.actions;
export default FavouriteSlice.reducer