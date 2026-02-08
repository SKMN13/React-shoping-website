import React, { useContext, useState } from 'react'
import Button from 'react-bootstrap/Button';
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
const TodoList = () => {
  let [items,setItems]=useState([
   { id:1,label:"jack",checked:true},
   { id:2,label:"sam",checked:true},
   { id:3,label:"ram",checked:false},
]);
let [newItem,setNewItem]=useState("")
let [isPressed,setPressed]=useState(false)
let [createId,setCreateId]=useState(null)

let handleChecked=(id)=>{
  let setItem=items.map((item)=>{return item.id===id?{...item,checked:!item.checked}:item })
  setItems(setItem);   
}
let handleEdit=(id)=>{
  let editItem=items.find(item=>item.id===id)
  setNewItem(editItem.label)
  setPressed(true)
  setCreateId(id)
}

let handleAddORSave=()=>{
  if(isPressed){
    let editLabel=items.map((item)=>{return item.id===createId?{...item,label:newItem}:item})
    setItems(editLabel);
    setNewItem("");
    setPressed(false);
    setCreateId(null);
    
  }
  else{

    setItems([...items,{id:items.length+1,label:newItem,checked:false}]);
    setNewItem("")
  }
}

let handleDelet=(id)=>{
   let deleteitem=items.filter((item)=>item.id !== id).map((item,index)=>{return { ...item,id:index+1}  })
   setItems(deleteitem)
    
}




  return (
    <main className='tlist'>
      <input type="text" placeholder="enter the name " 
      value={newItem}
      className="inp"
      onChange={(e)=>{setNewItem(e.target.value)}} />
      <Button onClick={()=>handleAddORSave()} className='btn1'>{isPressed?"save":"add"}</Button>
    <ul>

        {
          items.map((item)=>{
          
            return(
              <li key={item.id} className="lis">
            <input type="checkbox" checked={item.checked} onChange={()=> handleChecked(item.id)}/>
            <label >{item.label}</label>
            <FaEdit role="button" tabIndex={0} onClick={()=>handleEdit(item.id)}/>
            <MdDeleteForever role="button" className="del" tabIndex={0} onClick={()=>handleDelet(item.id)}/>
            </li>
          )
         
        }
          )
     
        
        }
     
    </ul>
</main>
   
  )
}

export default TodoList