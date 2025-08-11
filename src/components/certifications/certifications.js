import React from "react";
import "./certifications.css";

export default function Certifications() {
  const certifications = [
    {
      name: "MERN Stack",
      issuer: "LCO",
      description: "Full-stack development with MongoDB, Express.js, React.js, and Node.js"
    },
    {
      name: "Data Science",
      issuer: "Ineuron",
      description: "Comprehensive data science and machine learning certification"
    },
    {
      name: "Frontend Expert",
      issuer: "Professional Certification",
      description: "Advanced frontend development and modern web technologies"
    },
    {
      name: "DSA",
      issuer: "GeeksForGeeks",
      description: "Data Structures and Algorithms certification"
    }
  ];

  return (
    <div className="certifications-section">
      <h2>Certifications & Achievements</h2>
      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div key={index} className="certification-card">
            <div className="cert-icon">🏆</div>
            <h3>{cert.name}</h3>
            <p className="issuer">{cert.issuer}</p>
            <p className="description">{cert.description}</p>
          </div>
        ))}
      </div>
      
      <div className="achievements-section">
        <h3>Key Achievements</h3>
        <div className="achievements-grid">
          <div className="achievement-item">
            <span className="achievement-icon">🎯</span>
            <span className="achievement-text">MSc in Physics from IIT Bombay with CGPA 7.56</span>
          </div>
          <div className="achievement-item">
            <span className="achievement-icon">⭐</span>
            <span className="achievement-text">12+ successful Upwork projects with 5-star ratings</span>
          </div>
          <div className="achievement-item">
            <span className="achievement-icon">🚀</span>
            <span className="achievement-text">Led development of AI-powered Document Management System</span>
          </div>
          <div className="achievement-item">
            <span className="achievement-icon">💼</span>
            <span className="achievement-text">Software Engineer at Zeon AI Labs specializing in AI/ML</span>
          </div>
        </div>
      </div>
    </div>
  );
} 