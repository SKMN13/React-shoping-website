import { useEffect, useState } from "react"
import axios from "axios"

function useApi(url){
 let [productList,setProductList]=useState([])
  let [error,setError]=useState("")
  let [isLoading,setIsLoading]=useState(true)

  useEffect(()=>{

      let fetchApi=async ()=>{
       try{
        /* difnt btwn  fet vs axios is fetch dont send error it only pass errror  manual, axios is normly trow error without proper data occur
          let response=await fetch(url)
          if(resopnse.ok)
          {
          let data=wait response.json
          setProdutList(data)
          }
          else{
            throw new Error("Data not Found")
            }
        */
           let response=await axios.get(url)
           setProductList(response.data)
          
       }
       catch(error){
           setError(error.message)
       }
       finally{
           setIsLoading(false)
       }
      }
      fetchApi()

  },[])
return {productList,error,isLoading,setProductList}
}
export default useApi;