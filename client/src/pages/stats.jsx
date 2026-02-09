import axios from "axios";
import { useState, useEffect } from "react";

export default function Stats() {
  let [data, setdata] = useState([]);
  let [statdata, setstatdata] = useState([]);
  let [err, seterr] = useState("");

  useEffect(() => {
    let getUser = async () => {
      try {
        let res = await axios.get("http://localhost:2000/api/");
        setdata(res.data.users);
      } catch (error) {
        seterr(error.message);
      }
    };
    getUser();
  }, []);

  let getStats = async () => {
    try {
      let res = await axios.get("http://localhost:2000/api/stats");
      setstatdata(res.data);
    } catch (error) {
      seterr(error.message);
    }
  };

  return (
    <>
      {err && <p style={{ color: "red" }}>{err}</p>}
     <table className="table table-bordered">
  <thead className="table-dark">
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Age</th>
      <th>Edit</th>
      <th>Delete User</th>
    </tr>
  </thead>

  <tbody>
    {data.map((user) => (
      <tr key={user._id}>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.age ?? "-"}</td>
        <td><button className="btn btn-warning">Edit</button></td>
        <td><button className="btn btn-danger">Delete</button></td>
      </tr>
    ))}
  </tbody>
</table>

      <div className="card">
        <div className="card-title">
          <h1>Users Stats</h1>
        </div>
        <div className="card-body">
          {statdata.length === 0 ? (
            <p>Click Stats to view data</p>
          ) : (
            statdata.map((stat) => (
              <p key={stat._id}>
                <strong>{stat._id}:</strong> {stat.totalUsers}
              </p>
            ))
          )}
        </div>
      </div>
      <button onClick={getStats}>Stats</button>
    </>
  );
}
