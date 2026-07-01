import React, { useState } from "react";
import Input from "./Input"
import Profile from "./profile";

const Inputbutton = () =>{
    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    console.log(name);
    console.log(email);
    console.log(password);
    
    return(
        <div>
            <Profile uname={name}/>
            <Input type="text" placeholder="name" value={name} setvalue={setname}/>
            <Input type="email" placeholder="email" value={email} setvalue={setemail}/>
            <Input type="password" placeholder="password" value={password} setvalue={setpassword}/>
            {/* <Input type="text" placeholder="porfolio" value={"some.com"}/> */}
        </div>
    )
}
export default Inputbutton;

