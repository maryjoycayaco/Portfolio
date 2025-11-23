import React from "react";

function Contact() {
  return (
    <div style={{ padding: "50px 20px", minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center", color: "#333" }}>
      <h1 style={{ textAlign: "center", marginBottom: "50px" }}>Contact Me</h1>
      
      <div style={{ 
        backgroundColor: "#fff", 
        padding: "50px", 
        borderRadius: "12px", 
        boxShadow: "0px 6px 20px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "25px",
        maxWidth: "600px",
        margin: "0 auto"
      }}>
        <p style={{ fontSize: "1.2rem" }}>Email: maryjoycayaco@gmail.com</p>
        <p style={{ fontSize: "1.2rem" }}>Phone: +63 981 543 9521</p>
        <p style={{ fontSize: "1.2rem" }}>Facebook: Mary Joy Peracullo Cayaco</p>
        <p style={{ fontSize: "1.2rem" }}>GitHub: github.com/maryjoycayaco</p>

        {/* Optional: filler text or description to occupy vertical space */}
        <p style={{ marginTop: "40px", fontSize: "1rem", color: "#666" }}>
          I am always open to new opportunities, collaborations, and questions. Feel free to reach out through any of the contacts above.
        </p>
      </div>
    </div>
  );
}

export default Contact;
