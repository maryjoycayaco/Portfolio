import React from "react";

function Projects() {
  return (
    <div style={{ padding: "50px 20px", maxWidth: "1000px", margin: "0 auto", color: "#333" }}>
      <h1>My Projects</h1>

      <div style={styles.projectCard}>
        <h3>Portfolio Website</h3>
        <p>My personal portfolio built with React to showcase my skills, hobbies, and projects.</p>
      </div>

      <div style={styles.projectCard}>
        <h3>E-commerce Project</h3>
        <p>First year, second semester project. Not fully functional but demonstrates basic web development skills.</p>
      </div>

      <div style={styles.projectCard}>
        <h3>Inventory Reorder Prediction App</h3>
        <p>React web app predicting which products need reordering based on inventory, sales, and lead time. Fetches 100+ products from an API and provides a dashboard.</p>
      </div>

      <div style={styles.projectCard}>
        <h3>Class/Professor Activity</h3>
        <p>Activity assigned during laboratory session as part of our coursework.</p>
      </div>

    </div>
  );
}

const styles = {
  projectCard: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    marginBottom: "30px"
  },
};

export default Projects;
