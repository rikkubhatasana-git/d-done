import { createSlice } from "@reduxjs/toolkit"

const cartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        AddIteem:(state,action)=>{
            state.push(action.payload)
        },
        RemoveItem:(state,action)=>{
            return state.filter((item)=>(
                item.cart.id !== action.payload
            ))
        }
    }
})

export const {AddIteem,RemoveItem}=cartSlice.actions
export default cartSlice.reducer