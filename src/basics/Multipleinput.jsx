import React, { useState } from 'react'

const Multipleinput = () => {
    const [name,setName]=useState("");
    const handleChange=(e)=>{
        setName(e.target.value)
    }
  return (
    <div>
        <label>Firstname:
            <input type='text' name='firstname' value={name.firstname} onChange={handleChange}>
            </input>
        </label>
        <label>lastName:
            <input type='text' name='lastname' value={name.Lastname} onChange={handleChange}>
            </input>
        </label>
    </div>
  )
}

export default Multipleinput