import React from "react";
import Props from "./Props";
function Student(){
    return(
        <div>
            <h1>Props example</h1>
            <Props name="meha" age={20} />
            <Props name="gokul" age={22} />
            <Props name="vikash" age={19} />
        </div>
    )
}
export default Student