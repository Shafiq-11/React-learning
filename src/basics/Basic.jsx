import { useState } from "react";
import Form from "./Form";

function dummy(){
    return 38;
}

function Basic(){
    const bike={
        name:"yamaha",
        year:2020,
        topspeed:200
    };
    const Cars=["ford",23,"car"];
    const hp = 120.4;
    return(
        <div>
            <h1>These are maps content</h1>
            <ul>
                {Cars.map((car)=><li key={car}>this is {car}</li>)}
            </ul>
            <ul>
                {Cars.map((car,index)=><li key={index}>-{car}</li>)}
            </ul>
            <p>The bike has {hp}.</p>
            <p>The bike has torque {dummy()}.</p>
            <p>The bike {bike.name} model is {bike.year} go with the top speed of {bike.topspeed}</p>
            <Form/>
        </div>
    )
}

export default Basic;