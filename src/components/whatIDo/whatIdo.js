import React from "react";
import "./whatIdo.css";

export default function WhatIdo() {
  return (
    <div className="whatido-main">
      <div className="whatido-text">
        <h1>What I Do</h1>
        <p>
          I am a passionate Software Engineer with expertise in building scalable applications, 
          implementing AI/ML solutions, and creating seamless user experiences. My journey spans 
          from developing RAG pipelines and AI chatbots to building full-stack web applications.
        </p>
      </div>
      
      <div className="freelancing-section">
        <h2>Freelancing Excellence</h2>
        <div className="freelancing-stats">
          <div className="stat-card">
            <div className="stat-number">12+</div>
            <div className="stat-label">Completed Jobs</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5★</div>
            <div className="stat-label">Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </div>
        <p className="freelancing-desc">
          Successfully delivered projects on Upwork including React.js websites, Node.js backends, 
          FastAPI applications, and Streamlit dashboards. Hosted solutions on AWS, Azure, and 
          other cloud platforms with a focus on scalability and performance.
        </p>
      </div>
    </div>
  );
}
