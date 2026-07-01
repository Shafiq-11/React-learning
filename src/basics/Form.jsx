import React, { useState } from 'react'

const Form = () => {
    const[name,setName]=useState("");
    function handleSubmit(e){
        e.preventDefault();
        alert("Submitted");
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Enter name:
                    <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
                </label>
                <h1>name is:{name}</h1>
                <button onSubmit={handleSubmit}>Sumbit</button>
            </form>
        </div>
    )
}

export default Form