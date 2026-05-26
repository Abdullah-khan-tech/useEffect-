import { useState,useEffect, use } from "react";
function Hello(){
    const [count,setCount]=useState(0);
   useEffect(()=>{
    document.title=`Count:${count}`;
    alert("useEffect called")
   },[count])
    return(
        <div>
           
            <h1>Count:{count} </h1>
            <button onClick={()=> setCount(count+1)}>Increase</button>
            
        </div>
    )
}
export default Hello;