import React from 'react'
import { useState } from 'react';


function Onchange(){
    const[name , setName]=useState('');
    const handleChange =(e)=>{
        setName(e.target.value);
    }
    return(
        <div>
            <h1>Name</h1>
            <input type="text" value ={name} onChange={handleChange}/>
            <h1>{name}</h1>
        </div>
    )
}
export default Onchange