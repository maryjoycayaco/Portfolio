import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <div style={{ backgroundColor: "#f8e1e7", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
        
        {/* Navbar */}
        <nav style={styles.navbar}>
          <Link style={styles.link} to="/">Home</Link>
          <Link style={styles.link} to="/about">About</Link>
          <Link style={styles.link} to="/projects">Projects</Link>
          <Link style={styles.link} to="/contact">Contact</Link>
        </nav>

        {/* Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    padding: "20px 0",
    backgroundColor: "#f8c8d8",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "18px",
  },
};

export default App;
