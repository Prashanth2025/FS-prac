import { useEffect, useState } from "react";
import axios from "axios";

function useDebounce(text,delay){
    let [debtext,setdebtext]=useState(text)

    useEffect(()=>{
        const handler=setTimeout(()=>{
            setdebtext(text)
        },delay)
        return ()=>{clearTimeout(handler)}
    },[text,delay])
    return debtext
}

export default function Search(){
    let [data,setdata]=useState([])
    let [text,settext]=useState("")

    let debText=useDebounce(text,1000)

    useEffect(()=>{

        async function getData() {
            try {
                let res=await axios.get(`https://dummyjson.com/users`);
                setdata(res.data.users)
            } catch (error) {
                console.log(error.message)
            }
        }
        getData()
    },[])

    let filteredUsers=data.filter((u)=>
        `${u.firstName} ${u.lastName}`
        .toLowerCase()
        .includes(debText.toLowerCase())
    )
    let selectHandler=(e)=>{
        settext(e.target.value)
    }

return(
    <>
    
    <input type="text" value={text} onChange={selectHandler}/>

    {filteredUsers.map((p)=>(
        <ul key={p.id}>
            <li>{p.firstName}</li>
            <li>{p.lastName}</li>
            <li>{p.email}</li>
        </ul>
    ))}
    </>
)
}