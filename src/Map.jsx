import React from 'react'
import { useState } from 'react';
function Map(){
    const name=["meha","vikash","gok gok gokul","naveen","mani","mahendiraprasath"]

    return(
        <div>
            {name.map((item,index)=>{
               return <h1 key={index}>{index}.{item}</h1>
            })}
        </div>
    )
    
}
export default Map