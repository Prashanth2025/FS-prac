import { useState } from "react";
import axios from "axios";
export default function Prime() {
  let [num, setnum] = useState(0);
  let [result, setresult] = useState("");
  let [paliresult, setPaliresult] = useState("");
  let [arr, setarr] = useState("");
  let submit = async () => {
    try {
      let res = await axios.post("http://localhost:2000/api/prime", {
        num: num,
      });
      let pali = await axios.post("http://localhost:2000/api/pali", {
        num: num,
      });
      if (!res.data.msg) {
        setresult(`${num} is  not prime number`);
      } else {
        setresult(`${num} is prime number`);
      }
      setarr(res.data.result + " ");

      if (!pali.data.msg) {
        setPaliresult(`${num} is not palindrome`);
      } else {
        setPaliresult(`${num} is palindrome`);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <input
        type="text"
        placeholder="enter number"
        onChange={(e) => setnum(Number(e.target.value))}
      />
      <button onClick={submit}>Check</button>
      <p>{result}</p>
      <p>{arr}</p>
      <p>{paliresult}</p>
    </>
  );
}
