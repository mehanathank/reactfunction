import React from "react";
function Props1({name,age}){
    return(
        <div>
            <table>
                <tr><td><h2>Name :</h2></td><td><h3>{name}</h3></td></tr>
                <tr><td><h2>Age :</h2></td><td><h3>{age}</h3></td></tr>
            </table>
             
        </div>
    )
}

export default Props1