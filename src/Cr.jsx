import React, { useState } from "react";
function Cr(){
    const[name,setName]=useState(true);
    const change =() =>{
        setName(!name);
    }
    return(
        <div>
            {name ? <h1>God</h1>:<h1>Devil</h1>}
            <button onClick={change}>Change Name</button>
        </div>
    )
}
export default Cr