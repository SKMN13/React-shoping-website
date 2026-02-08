import { Button, Grid, Paper, TextField, Typography } from '@mui/material'
import {useForm} from 'react-hook-form'
import * as Yup from "yup"
import {yupResolver} from "@hookform/resolvers/yup"
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import axios from 'axios';
import { useState } from 'react';

let renderCount=0;
const SignUp = () => {
     let schema=Yup.object().shape({
      name:Yup.string().required("name is required").matches(/^[A-Z][a-z0-9]+[ 0-9][A-Z][a-z]+$/,"Enter proper name"),
      password:Yup.string().required("create password").matches(/^[A-Z0-9a-z]+$/,"enter password").min(8,"password must be on 8 letters"),
      cPassword:Yup.string().oneOf([Yup.ref("password"),null],"Password Cannot Match"),
      email:Yup.string().required("Enter your email ID").matches(/^[A-Za-z0-9]+@(gmail|yahoo).(in|com|net|info)$/i,"Enter your  correct mail ID"),
      age:Yup.number().min(18,"minimum age is 18").max(30,"maximum age is 30")
     })

      let paper = {
        width:400,
        margin:"20px auto",
        padding:'20px',
        display:"grid",
        gap:'20px'   
    }
    
    renderCount++
    let {register,handleSubmit,formState:{errors}}=useForm({

      resolver:yupResolver(schema)
    }
    );
    let [userData,setUserData]=useState({
      name:"",
      password:"",
      email:"",
      age:""
    }
    )
    let handleChange=(e)=>{
        let {value,name}=e.target
      console.log(e.target.value)

      setUserData({
        ...userData,
        [name]:value
      }

      )

    }

    let handleData=()=>{
      
       fetch("http://localhost:5000/userData",{
          method:"POST",
            headers:{
        "Content-Type":"application/json"
      },
     
      body:JSON.stringify(userData)
       })
       .then(()=>{
        alert ("successfully sign up")
       })
       setUserData({
      name:"",
      password:"",
      cPassword:"",
      email:"",
      age:""
    }

       )
    }
  return (
    <Paper elevation={20} style={paper} component={"form"} onSubmit={handleSubmit(handleData)}>
    <Typography textAlign={"center"} variant='h5'>SignUp-{renderCount}</Typography>
  
        <TextField value={userData.name} label="name" placeholder='name' {...register("name")}  error={!!errors.name} helperText={errors.name?.message} onChange={handleChange} fullWidth/>
   
        <TextField value={userData.password} label="password" type="password" placeholder='password' {...register("password")} error={!!errors.password} helperText={errors.password?.message} onChange={handleChange} fullWidth /> 
        <TextField label="correctpassword" placeholder='cPassword' {...register("cPassword")} error={!!errors.cPassword} helperText={errors.cPassword?.message} fullWidth/> 
        <TextField value={userData.email} label="email" placeholder='email' {...register("email")} error={!!errors.email} helperText={errors.email?.message} onChange={handleChange} fullWidth/> 
        <TextField value={userData.age} label="age" placeholder='age' {...register("age")} error={!!errors.age} helperText={errors.age?.message} onChange={handleChange} fullWidth/> 
       
        <Button variant='contained' color='warning' type='submit'>SignUp</Button>
        

    
    </Paper>
  )
}

export default SignUp