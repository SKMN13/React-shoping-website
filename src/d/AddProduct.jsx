import React, { useState } from 'react'
import {Button, Grid, Paper, TextField, Typography} from '@mui/material'
import "../index.css"
import { useNavigate } from 'react-router'
const AddProduct = () => {
    let paper = {
        width:400,
        margin:"20px auto",
        padding:'20px',   
    }
let navigate=useNavigate()
let [addProduct,setAddProduct]=useState( {  
     title: "",
     image:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1694155440745-619--Jabh2L._SL1048_.jpg",
     price: 0,
     brand: "",
     category: "",
     discount: 0,
     color:""
   }
    
    ,)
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

       setAddProduct({
         ...addProduct,
         [name]:value
        })
      //}
  }

  let handleAdd=(e)=>{
        e.preventDefault()
      
    fetch("http://localhost:5000/products",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
     
      body:JSON.stringify(addProduct)
    })
    .then(()=>{
      alert("Data sucessfuly stored!")
    })
    setAddProduct({    
     title: "",
     price: 0,
     brand: "",
     category: "",
     discount: 0,
     color:""
    })
  }
 
  
  
  return (
   
    <Paper elevation={20} style={paper} className='pap' >
        <Typography variant='h5' textAlign={'center'} class="container-fluid text-center text-white bg-primary ">Create New Product</Typography>
       
        <Grid component="form"  style={{display:"grid",gap:"20px",padding:"20px"}} onSubmit={handleAdd}  >
           <TextField value={addProduct.title} name="title" label="title" variant="outlined" onChange={handleChange} fullWidth required />
            <TextField value={addProduct.category}name="category" label="category" variant="outlined" onChange={handleChange} fullWidth required/>
            <TextField value={addProduct.price} name="price" type="number"  label="price" variant="outlined" onChange={handleChange} required />
            <TextField value={addProduct.brand}name="brand" label="brand" variant="outlined" onChange={handleChange} fullWidth required/>
            <TextField value={addProduct.color} name="color"   label="color" variant="outlined" onChange={handleChange}required/>
            <TextField value={addProduct.discount} name="discount" type="number"  label="discount" variant="outlined" onChange={handleChange} />
            <Button type="submit" variant='contained'>ADD</Button>

            <Grid container spacing={2}  style={{text_align:"center",display:"flex"}}>
              <Grid  size={6} >
               <Button  variant='contained' color='secondary' onClick={()=>{navigate("/")} }>Return To Home</Button>
              </Grid>
              <Grid  size={6} >
              <Button  variant='contained' color='dark' onClick={()=>{navigate("/product")}}>CANCEL</Button> 
              </Grid>
              

            </Grid>
         
        </Grid>
      
    </Paper>
  )
}

export default AddProduct