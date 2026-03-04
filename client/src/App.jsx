import "./App.css";
import Prime from "./pages/cal";
import Contact from "./pages/contact";
import Stats from "./pages/stats";
import Users from "./pages/crud";
import { BrowserRouter as Router, Route, Link, Routes } from "react-router-dom";
import Signup from "./pages/signup"
import Search from "./pages/Posts";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                home
                <Link className="btn btn-primary" to="/contact">
                  Contact
                </Link>
                <Link className="btn btn-warning" to="/stats">
                  Stats
                </Link>
                <Link className="btn btn-warning" to="/dash">
                  Dash
                </Link>

              </div>
            }
          ></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/prime" element={<Prime />}></Route>
          <Route path="/stats" element={<Stats />}></Route>
          <Route path="/dash" element={<Users/>}></Route>
          <Route path="/signup" element={<Signup/>} ></Route>
          <Route path="/post" element={<Search/>}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
