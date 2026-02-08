import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/esm/Button'

const UEffect = () => {
  let [count,setCount]=useState(0)
  
  useEffect(()=>{

      console.log(`Count:${count}`)
     
  },[count])

  let handleReset=()=>{
    setCount(0)
    alert('data rest!')
  }

  return (
   <div>
    <h1>Count:{count}</h1>
    <Button 
    variant='success'
    onClick={()=>setCount(count+1)}
    style={{margin:2 ,color:"yellow"}} 
    >Count</Button>
    <Button variant='danger' onClick={()=>setCount(count-1)}
          style={{margin:2,color:"pink"}} 
    >decrease</Button>
     <Button variant="dark" onClick={handleReset}
          style={{margin:2,color:"orange"}} 
    >Reset</Button>

   </div>
  )
}

export default UEffect
