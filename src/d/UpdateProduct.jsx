import React, { useEffect, useState } from 'react'
import {Button, Grid, Paper, TextField, Typography} from '@mui/material'
import "../index.css"
import { useNavigate, useParams } from 'react-router'
import axios from 'axios'

const UpdateProduct = () => {
let paper = {
        width:400,
        margin:"20px auto",
        padding:'20px',
      
    }


let navigate=useNavigate()
let [updateProduct,setUpdateProduct]=useState(null)
  let handleChange=(e)=>{
     let {value,name}=e.target
  
    //  let fieldName=name.split("rating.")[1]
    //  if(name.includes("rating.")){
    //   setAddProduct({
    //     ...addProduct,
    //     rating:{

    //       ...addProduct.rating,
    //       [fieldName]:value
    //     }
    //     })
    //  }
    //  else{

       setUpdateProduct({
         ...updateProduct,
         [name]:value
        })
      //}
  }
  let {id}=useParams()
  useEffect(()=>{
    axios.get(`http://localhost:5000/products/${id}`)
    .then(res=>setUpdateProduct(res.data))
  },[])
  let handleAdd=(e)=>{
        e.preventDefault()
      
    fetch(`http://localhost:5000/products/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
     
      body:JSON.stringify(updateProduct)
    })
    .then(()=>{
      alert("Saved sucessfully!")
    })
    navigate("/product")
  }
 
  
if(updateProduct!==null){

    return (
     
      <Paper elevation={20} style={paper} className='pap' >
          <Typography variant='h5' textAlign={'center'} >Update Product</Typography>
         
          <Grid component="form"  style={{display:"grid",gap:"20px",padding:"20px"}} onSubmit={handleAdd}  >
             <TextField value={updateProduct.title} name="title" label="title" variant="outlined" onChange={handleChange} fullWidth required />
              <TextField value={updateProduct.category}name="category" label="category" variant="outlined" onChange={handleChange} fullWidth required/>
              <TextField value={updateProduct.price} name="price" type="number"  label="price" variant="outlined" onChange={handleChange} required />
              <TextField value={updateProduct.brand}name="brand" label="brand" variant="outlined" onChange={handleChange} fullWidth required/>
              <TextField value={updateProduct.color} name="color"   label="color" variant="outlined" onChange={handleChange}required/>
              <TextField value={updateProduct.discount} name="discount" type="number"  label="discount" variant="outlined" onChange={handleChange} />
              <Button type="submit" variant='contained' color='success'>SAVE</Button>
           
          </Grid>
        
         <Button  variant='outlined' onClick={()=>{navigate("/")}}>Return To Home</Button>
      </Paper>
    )
   }
   else{
   <div>Loading...</div>
   }
}

export default UpdateProduct