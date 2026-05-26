import { useState,useEffect } from "react";
function Windo(){
 useEffect(()=>{
    alert("i will run on each render")
 })
    return(
        <div>
    <h2>Hello Bhaiya</h2>
        </div>
    )
}
export default Windo;