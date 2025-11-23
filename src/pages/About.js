import React from "react";

function About() {
  return (
    <div style={{ padding: "50px 20px", minHeight: "100vh", color: "#333", backgroundColor: "#f8e1e7" }}>
      
      {/* About Me */}
      <div style={{ maxWidth: "900px", margin: "0 auto", marginBottom: "60px", backgroundColor: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0px 4px 16px rgba(0,0,0,0.1)" }}>
        <h1>About Me</h1>
        <p style={{ fontSize: "1.2rem", lineHeight: "1.8", marginTop: "15px" }}>
          I am a Computer Science student passionate about programming and web development. 
          I enjoy creating projects that help me practice coding, problem-solving, and design. 
          My goal is to continue learning and improving my skills while building projects that are practical and visually appealing.
        </p>
      </div>

      {/* Skills Section */}
      <div style={{ maxWidth: "900px", margin: "0 auto", marginBottom: "60px", backgroundColor: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0px 4px 16px rgba(0,0,0,0.1)" }}>
        <h2>Skills & Knowledge</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
          {["React", "JavaScript", "HTML & CSS", "MySQL"].map(skill => (
            <div key={skill} style={{
              backgroundColor: "#fce4ec",
              padding: "15px 20px",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
              flex: "1 1 200px",
              textAlign: "center"
            }}>
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Hobbies Section */}
      <div style={{ maxWidth: "900px", margin: "0 auto", marginBottom: "60px", backgroundColor: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0px 4px 16px rgba(0,0,0,0.1)" }}>
        <h2>Hobbies & Interests</h2>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.7", marginTop: "10px" }}>
          Outside of academics, I enjoy activities that encourage creativity, focus, and patience. These include playing the guitar, coding small projects, baking, and crocheting.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "25px" }}>
          {["Playing Guitar", "Coding", "Baking", "Crocheting"].map(hobby => (
            <div key={hobby} style={{
              backgroundColor: "#fce4ec",
              padding: "15px 20px",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
              flex: "1 1 200px",
              textAlign: "center"
            }}>
              {hobby}
            </div>
          ))}
        </div>
      </div>

      {/* Extra Space Filler (optional) */}
      <div style={{ maxWidth: "900px", margin: "0 auto", backgroundColor: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0px 4px 16px rgba(0,0,0,0.1)" }}>
        <h2>About My Learning Journey</h2>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.7", marginTop: "10px" }}>
          I am continuously learning new technologies and improving my skills through personal projects and coursework. 
          This portfolio represents my journey and what I have accomplished so far in web development and programming.
        </p>
      </div>

    </div>
  );
}

export default About;
