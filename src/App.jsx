import React from 'react'
import Home from './d/Home'
import {BrowserRouter as Router,Routes,Route, Link} from "react-router"
import LogIn from './d/LogIn'
import Product from './d/Product'
import { List } from './d/List'
import { Details } from './d/Details'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import NavBar from './d/NavBar.jsx'
import UEffect from './d/UEffect.jsx'
import NotFound from './d/NotFound.jsx'
import "./App.css"
import TodoList from './d/TodoList.jsx'
import AddProduct from './d/AddProduct.jsx'
import UpdateProduct from './d/UpdateProduct.jsx'
import Wisthlist from './d/Wisthlist.jsx'
import SignUp from './d/SignUp.jsx'
import Db from './d/gt.jsx'

export let newUser="sam"

if(!localStorage.getItem("cart"))
{
  localStorage.setItem("cart",JSON.stringify([]))
}

function App () {

  return (
   <Router>
    
    <NavBar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login/:newUser" element={<LogIn/>}/>
      <Route path="/product" element={<Product />} >
       <Route index element={<List/>}/>
       <Route path="list" element={<List/>}/>
       <Route path="details" element={<Details/>}/>
        
       </Route>
      <Route path="/usEffect" element={<UEffect/>}/>
      <Route path="/todolist" element={<TodoList/>}/>
      <Route path="/addProduct" element={<AddProduct/>}/>
      <Route path="/update/:id" element={<UpdateProduct/>}/>
      <Route path="/signUp" element={<SignUp/>}/>
      <Route path="/wishlist" element={<Wisthlist/>}/>
      <Route path="*" element={<NotFound/>}/>
      <Route path="/Db" element={<Db/>}/>
    </Routes>
   </Router>
  
   
  )
}

export default App