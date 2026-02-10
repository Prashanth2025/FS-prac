import { useState,useEffect } from "react";
import axios from "axios";

export default function Users(){
   let [form,setform]=useState({
    name:"",
    email:"",
    password:"",
    age:"",
   })
  const [users, setusers] = useState([]);
  const [edit,setedit]=useState(null)
    const API="http://localhost:2000/api"


    const getUsers = async () => {
    try {
      const res = await axios.get(API);
      setusers(res.data.users);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleChange= (e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }
    let handleSubmit= async(e)=>{
        e.preventDefault()
        try {
            

           if(edit){
             await axios.put(`${API}/${edit}`,form)
             setedit(null)
           }else{
            await axios.post(`${API}/user`,form)
           }
           setform({
             name:"",
    email:"",
    password:"",
    age:"",
           })
           getUsers()
        } catch (error) {
            console.log(error)
        }
    }

    const Edit=(user)=>{
    setedit(user._id)
    setform({
        name: user.name,
      email: user.email,
      age: user.age
    })
    
}

const deleteUser= async(id)=> {
  try {
    await axios.delete(`${API}/${id}`)
    getUsers()
  } catch (error) {
    console.log(error)
  }    
}
    



return(
    <>
    
     <div className="container mt-4">
      <h3 className="mb-3 text-center">User CRUD (Bootstrap Form)</h3>

      <form onSubmit={handleSubmit}>
        <div>
            <label className="form-label">Name</label>
            <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            />
        </div>
        <div>
            <label className="form-label">Email</label>
            <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            />
        </div>
        <div>
            <label className="form-label">Age</label>
            <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            required
            />
        </div>
        <div>
            <label className="form-label">Password</label>
            <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
           
            />
        </div>
        <button className="btn btn-primary w-100">
          {edit ? "Update User" : "Add User"}
        </button>
      </form>


</div>
<table>
    <thead>
        <tr>
            <th>
                name
            </th>
            <th>Email</th>
            <th>Age</th>
            
        </tr>
    </thead>
    <tbody>
        {users.map((u)=>(
            <tr key={u._id}>
                 <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.age}</td>
              <td>
                <button onClick={()=>Edit(u)}>EDIT</button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>deleteUser(u._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
        ))}
    </tbody>
</table>
    </>
)
}