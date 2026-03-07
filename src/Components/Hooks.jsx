import React, { useState, useEffect, Link, useRef } from 'react';


const Hooks = () => {

  const [start, setstart]=useState(0)  

  const counter=()=>{
    setstart(start+1)
  }
 
  const btnref=useRef()
  const colorhandler=()=>{
      btnref.current.style.color="red"
  }


  return (
    
    <div >
         
         <h1 ref={btnref}>Add items here {start}</h1>
         <button onClick={counter}>Add</button>

         <btuuon onClick={colorhandler}>Color changer</btuuon>
    </div>
  )
};

export default Hooks;



// import React, { useRef, useState } from 'react'

// const Hooks = () => {
 
//     const [open, setopen]=useState(0)

//     const handleclick=()=>{
//         setopen(open+1)
//     }

//     const btnref=useRef()

//     const refhandle=()=>{
//         btnref.current.style.color="red"
//     }

//   return (
//     <div>
//      <h1>Add item here {open}</h1>
//      <button onClick={handleclick}>click me</button>

//      <button ref={btnref}>Btn 1</button>
//      <button onClick={refhandle}>Btn 2</button>

//      <div class="card">
//        <div class="content">
//            <div class="front">
//                <h3 class="title">Hey</h3>
//                <p class="subtitle">Hover me :)</p>
//            </div>

//            <div class="back">
//                <p class="description">
//                    Cool description so you can read it too my friend
//                </p>
//            </div>
//        </div>
//    </div>

//     </div>
//   )
// }

// export default Hooks