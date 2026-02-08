import React, { useContext, useState,useEffect } from 'react'
import { useParams } from 'react-router'
import useApi from './products'

const LogIn = () => {
   let {productList}=useApi("http://localhost:5000/products")
    let{newUser}=useParams()

    let [userId,setUserId]=useState("")

  //  useEffect(()=>setUserId="jack",[userId]) 
  
    
    return (
      <>
    <div>LogIn-{newUser}</div>
     <div>Product={productList.length}</div>
     <div>{userId}</div>
     
</>
  )
}

export default LogIn
