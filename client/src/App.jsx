import "./App.css";
import Prime from "./pages/cal";
import Contact from "./pages/contact";
import Stats from "./pages/stats";
import { BrowserRouter as Router, Route, Link, Routes } from "react-router-dom";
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
              </div>
            }
          ></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/prime" element={<Prime />}></Route>
          <Route path="/stats" element={<Stats />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
