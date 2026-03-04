import { formToJSON } from "axios";
import { useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function Signup(){
const [error,seterror]=useState("")
const[cpass,setcpass]=useState("")
const [passerror,setPasserror]=useState("")
const navigate=useNavigate()
    const [form,setform]=useState({
        name:"",
        email:"",
        password:"",
        age:""
    })
    const handleChange=(e)=>{
    setform({...formToJSON,[e.target.name]:e.target.value})
}

let validEmail=(email)=>{
    const regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return regex.test(email)
}

const sumbitHandle=async(e)=>{
e.prevent.default()
seterror("")
if(!validEmail){
    seterror("enter valid emial")
}
try {
    const res=await axios.post("")
        navigate('/login')
} catch (error) {
    seterror(error.res.data[0].msg||"something went wrong")
}
}
const validPassword=(e)=>{
    const newPass=e.target.value
    setcpass(newPass)
    if(cpass!==form.password){
        setPasserror("Password not match , enter correct password")
    }
}

return(<>
<form onSubmit={sumbitHandle}> 
<input type="text" placeholder="enter name" value={form.name} onChange={handleChange}></input>
<input type="email" placeholder="enter email" value={form.email} onChange={handleChange}></input>
<input type="password" placeholder="enter password" value={form.password} onChange={handleChange}></input>
<input type="password" placeholder="re-enter password" value={cpass} onChange={validPassword}></input>
<input type="number" placeholder="enter age" value={form.age} onChange={handleChange}></input>
<button type="submit">Sign-up</button>
</form>

{passerror&&(<p style={{color:"red"}}>{passerror}</p>)}
{error&&(<p style={{color:"red"}}>{error}</p>)}
</>)

}