export function Slide1({ input, setinput, submitHandle }) {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">Slide 1</h5>

        <form onSubmit={submitHandle}>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter name"
            value={input.name}
            onChange={(e) => setinput({ ...input, name: e.target.value })}
          />

          <input
            type="email"
            className="form-control"
            placeholder="enter email"
            value={input.email}
            onChange={(e) => setinput({ ...input, email: e.target.value })}
          />
          <button type="submit">submit</button>
        </form>
      </div>
    </div>
  );
}

export function Slide2() {
  return (
    <>
      <h1>slide2</h1>
    </>
  );
}
export function Slide3() {
  return (
    <>
      <h1>slide3</h1>
    </>
  );
}
