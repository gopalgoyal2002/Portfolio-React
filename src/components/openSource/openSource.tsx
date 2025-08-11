import React from "react";
import "./opensource.css";
import { openSourceData } from "../../data";

export default function OpenSourceComponent() {
  return (
    <div className="opensource-section">
      <h2 className="section-title">Open Source Contributions</h2>
      
      <div className="opensource-content">
        {openSourceData["openSourceData"].map((data, index) => (
          <div key={index} className="contribution-card">
            <div className="contribution-header">
              <div className="org-info">
                <img src={data.Path} alt={data.componyName} className="org-logo" />
                <div className="org-details">
                  <h3 className="org-name">{data.componyName}</h3>
                  <a href={data.weblink} target="_blank" rel="noopener noreferrer" className="org-link">
                    Visit Organization
                  </a>
                </div>
              </div>
            </div>
            
            <div className="contribution-details">
              <div className="contribution-text">
                <h4 className="contribution-heading">{data.heading}</h4>
                <div className="contribution-links">
                  <a href={data.repolink} target="_blank" rel="noopener noreferrer" className="repo-link">
                    View Repository
                  </a>
                  <a href={data.maingithub} target="_blank" rel="noopener noreferrer" className="github-link">
                    GitHub Profile
                  </a>
                </div>
              </div>
              
              <div className="contribution-stats">
                <div className="stat-item">
                  <span className="stat-number positive">+{data.add}</span>
                  <span className="stat-label">Additions</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number negative">-{data.subtract}</span>
                  <span className="stat-label">Deletions</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
