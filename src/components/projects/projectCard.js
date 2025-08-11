import React from "react";
import "./project.css";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function ProjectCard(props) {
  return (
    <div className="project-div">
      <div className="project-header">
        <h3 className="project-title">{props.heading}</h3>
      </div>

      <div className="project-description">
        <ul className="project-list">
          {props.desc["desc"].map((data, id) => (
            <li key={id} className="project-item">{data}</li>
          ))}
        </ul>
      </div>

      <div className="projects-link">
        <a href={props.github} target="_blank" rel="noopener noreferrer" className="project-link">
          <GitHubIcon className="project-icon" />
          <span>GitHub</span>
        </a>
        <a href={props.live} target="_blank" rel="noopener noreferrer" className="project-link">
          <OpenInNewIcon className="project-icon" />
          <span>Live Demo</span>
        </a>
      </div>
    </div>
  );
}
