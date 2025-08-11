import React from "react";
import "./education.css";
import IITLOGO from "../../assests/images/iitb.png";
import SSjainLOGO from "../../assests/images/ssjain.jpg";
import { competitiveSites } from "../../data";

export default function Education() {
  return (
    <div className="education-section">
      <h2 style={{ textAlign: "center" }}>
        <strong>Education</strong>
      </h2>
      <div className="main-educations">
        <div className="education">
          <img src={IITLOGO} alt="IIT BOMBAY" />
          <div className="education-names">
            <h2>Indian Institute of Technology Bombay</h2>
            <p>
              Master's in Physics <strong> 2021 - 2023</strong>
            </p>
            <p className="cgpa">CGPA: <strong>7.56</strong></p>
            <p className="location">📍 Bombay, India</p>
          </div>
        </div>
        <div className="education">
          <img
            src={SSjainLOGO}
            alt="S. S. Jain Subodh College Jaipur (University of Rajasthan)"
          />
          <div className="education-names">
            <h2>S.S.Jain Subodh College, University of Rajasthan</h2>

            <p>
              BSc in Physics Honors <strong>2018 - 2021</strong>
            </p>
            <p className="cgpa">Percentage: <strong>80%</strong></p>
            <p className="location">📍 Jaipur, India</p>
          </div>
        </div>
      </div>
      
      <div className="portfolio">
      <h1 style={{ textAlign: "center" }}>Portfolio Repository</h1>
        <div className="portfolio-main">
          {competitiveSites["competitiveSites"].map((data, id) => (
            <ul key={id}>
              <li>
            <a
              href={data.profileLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className="iconify"
                data-icon={data.siteName}
                style={data.style}
                data-inline="false"
              >{data.siteName}</span>
            </a>
            </li>
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
