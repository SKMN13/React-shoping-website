import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/esm/Button';

export const Details = () => {
  let [newProducts,setNewProducts]=useState([{id:1,label:"",chacked:false
    }])

  let [isPressed,setIsPressed]=useState(false)
    useEffect(()=>{
    fetch("http://localhost:4000/newProducts",{method:"POST"})
    .then((response)=>{return response.json()})
    .then((data)=>{ setNewProducts(data)});
  },[]
  );


  
  
  
  return (
   
    <> 
    <div>Details
           <div>
              <input type="text" placeholder='enter the product name'/>
              <Button>{isPressed?"search":"add"}</Button>

            </div>
   
    </div>
    </>
  )
}
