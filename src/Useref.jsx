import React,{useRef} from "react";
function Useref(){
    const inputRef = useRef(null);
    const submitRef = useRef(null);
    const handleFocus=() =>{
        submitRef.current.focus();
    }
    return(
        <div>
            <h1>UseRef</h1>
            <input ref={inputRef} type="text" placeholder='Enter your name' />
            <input ref={submitRef} type="number" placeholder='Age' />
            <button onClick={handleFocus}>submit</button>
        </div>
    )
}
export default Useref