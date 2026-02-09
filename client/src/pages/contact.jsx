import { useState } from "react";
import { Slide1, Slide2, Slide3 } from "../comp";

export default function Contact() {

  const [input, setinput] = useState({ name: "", email: "" });
  let [submitted, setsubmitted] = useState(false);
  const isvalid = input.name.trim() !== "" && input.email.trim() !== "";
  const [index, setindex] = useState(0);
  
  let submitHandle = (e) => {
    e.preventDefault();
    setsubmitted(true);
  };
  
  let components = [
    <Slide1 input={input} setinput={setinput} submitHandle={submitHandle} />,
    <Slide2 />,
    <Slide3 />,
  ];
  let next = () => {
    if (index < components.length - 1) {
      setindex(index + 1);
    }
  };
  let prev = () => {
    if (index > 0) {
      setindex(index - 1);
    }
  };

  return (
    <>
      {components[index]}

      {submitted && (
        <div>
          <h1>hello{input.name}</h1>
          <h1>your email:{input.email}</h1>
        </div>
      )}

      <button
        onClick={next}
        disabled={index === components.length - 1 || (index === 0 && !isvalid)}
      >
        next
      </button>
      <button onClick={prev} disabled={index === 0}>
        prev
      </button>
    </>
  );
}
