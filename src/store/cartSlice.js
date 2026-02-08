import {createSlice} from "@reduxjs/toolkit"

let selectProduct=JSON.parse(localStorage.getItem("cart"))

const cartSlice=createSlice({
    name:"cart",
    initialState:selectProduct,
    reducers:{
        addProduct(state,action){
             state.push(action.payload)

             localStorage.setItem("cart",JSON.stringify([...state]))
        },
        removeProduct(state,action){
             let rProduct=state.filter((createproduct)=>createproduct.id!==action.payload)
             localStorage.setItem("cart",JSON.stringify([...rProduct]))
             return rProduct;
        }

    }
})

export default cartSlice.reducer


export let {addProduct,removeProduct}=cartSlice.actions