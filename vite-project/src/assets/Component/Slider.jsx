import React, { useState } from "react";
import data from "./data.json";


const Slider=()=> {
   const[next,setNext]=useState(0)
   const handleNext=()=>{
      if(next==data.length-1){
         setNext(0);
      }
      else{
      setNext(next+1)
      }
   }
   const handlePre=()=>{
      if(next==0){
         setNext(data.length-1)
      }else{
         setNext(next-1)
      }
   }
    return (
     <>
     <div>
  <h1 className="heading">Image-Closure</h1>

  <div className="slider">
    <button className="btn left-btn" onClick={handlePre}>{"<"}</button>

    <img src={data[next].download_url} alt="slider" />

    <button className="btn right-btn" onClick={handleNext}>{">"}</button>
  </div>
</div>

     </>
)
}
export default Slider;
