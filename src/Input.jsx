const Input = ({type,placeholder,value,setvalue}) =>{
    // const shaa={
    //     name:"shaa",
    //     age:30
    // };
    // const {name,age}=shaa;
    // console.log(name,age);
    return(
        <div><input type={type} name="" id="" placeholder={placeholder} value={value} onChange={(e)=>setvalue(e.target.value)}/></div>
    )
}
export default Input