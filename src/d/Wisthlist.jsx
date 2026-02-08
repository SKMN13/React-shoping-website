import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux'
import { MdDeleteForever } from "react-icons/md";
import { removeProduct } from '../store/cartSlice';
import { createSelector } from '@reduxjs/toolkit';
const Wisthlist = () => {
    let createSelect=useSelector((state)=>{return state.cart});
    let dispatch=useDispatch()
    

    let handleDelete=(reduxItem)=>{
      
    

        dispatch(removeProduct(reduxItem))
      

    }
  return (
      <div>
    {createSelect.length!==0 ?(

    <section className="products">
    {
      createSelect.map((product)=>(
       <Card key={product.id} className='pr'  style={{ width: '18rem' } } >
        <Card.Img variant="top" src={product.image} />
         <Card.Body >
         <Card.Title>{product.title}</Card.Title>
         <Card.Text style={{textAlign:"center"}}  >
         {`Rs.${product.price}`}
         </Card.Text>
         </Card.Body>
         <Card.Footer style={{textAlign:"center"}}>
        <Button variant="danger" onClick={()=>handleDelete(product.id)}><MdDeleteForever/></Button>

         </Card.Footer>
         </Card>
  )
      
 )

}

    </section>
    ):
      <h1>please add someProduct</h1>
    }
    
    

    </div>
    
  )
}

export default Wisthlist