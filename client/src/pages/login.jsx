import { useState } from "react";
// import { useSelector,useDispatch } from "react-redux";
import axios from "axios";

// export default function Login(){
//     let [form,setfrom]=useState({
//         email:"",
//         password:"",
//     })

//     const handleChange=(e)=>{
//         setfrom({[e.target.name]:e.target.value})
//     }
//     const handleSubmit=async(e)=>{
// e.prevent.default()
// try {
//      const res=await axios.post("")
     
//      if()
// } catch (error) {
    
// }
//     }
// }


export default function Login (){
    let [data,setData]=useState({
        email:"",
        password:""
    })
    let selectHandler=(e)=>{
        const {name,value}=e.target

        setData((p)=>({
            ...p,
            [name]:value
        }))
    }
    
    let submitHandler=async ()=>{
        try{
let res= await axios.post("",{email:data.email,password:data.password})
if(res.status===200){
    alert ("login sucessfull")
}
        }
        catch(error){
            alert(error.res?.data?.message || "something went wrong ")
        }
    }

    return (
        <>
        
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={data.email} onChange={selectHandler}/>
        <label htmlFor="password">Password  </label>
        <input id="password" type="password" name="password"value={data.password} onChange={selectHandler}/>
        <button onClick={submitHandler}>Login</button>
        </>
    )
}