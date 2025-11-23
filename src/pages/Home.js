import React from "react";
import MyPhoto from "../assets/Formal_pic.jpg";

function Home() {
  return (
    <div style={{ padding: "50px 20px", color: "#333", maxWidth: "1200px", margin: "0 auto" }}>

      {/* Hero Section */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "50px", marginBottom: "70px" }}>
        <img src={MyPhoto} alt="Mary Joy" style={{ width: "250px", borderRadius: "50%", boxShadow: "0px 6px 20px rgba(0,0,0,0.2)" }} />
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "15px" }}>Hello, I'm Mary Joy</h1>
          <h3 style={{ fontWeight: "normal", marginBottom: "25px" }}>Computer Science Student & Web Developer</h3>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8" }}>
            I am a Computer Science student interested in web development and programming. I enjoy building projects that are practical, educational, and visually appealing.
          </p>
        </div>
      </div>

      {/* Skills Section */}
      <div style={{ marginBottom: "70px" }}>
        <h2>Skills</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
          {["React", "JavaScript", "HTML & CSS", "MySQL"].map(skill => (
            <div key={skill} style={{ padding: "15px 20px", borderRadius: "10px", backgroundColor: "#fff", boxShadow: "0px 4px 12px rgba(0,0,0,0.1)", minWidth: "120px", textAlign: "center" }}>
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Featured Projects */}
      <div style={{ marginBottom: "70px" }}>
        <h2>Featured Projects</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "25px", marginTop: "25px" }}>
          <div style={styles.projectCard}>
            <h3>Portfolio Website</h3>
            <p>My personal portfolio built with React to showcase my projects and skills.</p>
          </div>
          <div style={styles.projectCard}>
            <h3>E-commerce Project</h3>
            <p>First-year project demonstrating basic web development. Not fully functional.</p>
          </div>
          <div style={styles.projectCard}>
            <h3>Inventory Reorder Prediction App</h3>
            <p>Predicts which products need reordering based on inventory and sales. Fetches 100+ products from an API and provides a dashboard.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  projectCard: {
    flex: "1 1 300px",
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0px 4px 14px rgba(0,0,0,0.1)",
  },
};

export default Home;
