import {Link, Outlet, useNavigate } from "react-router";

const Product=()=>{
   let returnNav= useNavigate()
    
    return(
        <>
        <div>Product
            <Link to="list">List</Link>
            <Link to="Details">Details</Link>  
        </div>
      <Outlet />
        <button onClick={()=>{returnNav("/")}}>return to homepage</button>
        </>
    )
}

export default Product;