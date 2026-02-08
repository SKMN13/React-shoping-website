import { useState,useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "/src/index.css"
import { ThreeDot } from "react-loading-indicators"
import useApi from './products';
import { MdOutlineAddShoppingCart } from "react-icons/md";
import { MdEditSquare } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";
import axios from 'axios';
import Swal from 'sweetalert2';
import { useDispatch, useSelector } from 'react-redux';
import {addProduct} from '../store/cartSlice'

export const List = () => {
//  let [productList,setProductList]=useState([])
//  let [error,setError]=useState("")
//  let [isLoading,setIsLoading]=useState(true)
  // useEffect(()=>{
  //   fetch("http://localhost:4000/products",{method:"GET"})
  //   .then((response)=>{
  //     if(response.ok){
  //       return response.json()   
  //     }
  //     else{
  //       throw new Error("search proper data")
  //     }
  //   })
  //   .then((data)=>{ setProductList(data)})
  //   .catch((error)=>{ setError(error.message)})
  //    .finally(()=>setIsLoading(false))
  // },[]
  // );
  let {productList,error,isLoading,setProductList}=useApi("http://localhost:5000/products")


 let navigate=useNavigate()
 
 let handleDelete=(id)=>{
  console.log(id)
  axios.delete(`http://localhost:5000/products/${id}`)
  .then(()=>{
      Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
    }
  )
  let deleteItem=productList.filter(product=>product.id!==id)
  setProductList(deleteItem)
 }
 let dispatch=useDispatch()
 let isProduct=useSelector((state)=>{return state.cart})
let handleAddToCart=(product)=>{
  let cartItem=isProduct.some((cartProduct)=>{return cartProduct.id===product.id})

      if(cartItem)
      {
        alert("Product Already Add")
      }
      else{
       dispatch(addProduct(product))
       alert("sucessfully added to wishlist!")
      }
}

  if(isLoading)
    {
      return(<div>
<ThreeDot color="#32cd32" size="large" text="Loading" textColor="#490cdd" />
        
      </div>)
    }
    else{
  
  return (
    
    <div><h1 className='h' >List</h1>
    <div>
      <span>
        To Create New Product
      </span>
      <Button onClick={()=>{navigate("/addProduct")}}>
        Click Here!
      </Button>
    </div>
    {productList.length!==0 &&(

    <section className="products">
    {
      productList.map((product)=>(
       <Card key={product.id} className='pr'  style={{ width: '18rem' } } >
        <Card.Img variant="top" src={product.image} />
         <Card.Body >
         <Card.Title>{product.title}</Card.Title>
         <Card.Text style={{textAlign:"center"}}  >
         {`Rs.${product.price}`}
         </Card.Text>
         <Card.Text>
          {product.model}
         </Card.Text>
         </Card.Body>
         <Card.Footer style={{textAlign:"center"}}>
        <Button variant="primary" onClick={()=>handleAddToCart(product)}><MdOutlineAddShoppingCart /></Button>
        
        <Button variant="secondary" onClick={()=>{navigate(`/update/${product.id}`)}}><MdEditSquare/></Button>

        <Button variant="danger" onClick={()=>handleDelete(product.id)}><MdDeleteForever/></Button>

         </Card.Footer>
         </Card>
  )
      
 )

}

    </section>
    )
    }
   {
      error && <p>{error}</p>
   }
    </div>
    
 

  )
}
}
