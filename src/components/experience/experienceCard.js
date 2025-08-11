import React from 'react'
import './experience.css'

export default function ExperienceCard(props) {
  // All experiences now use the same bullet point style
  const getItemClass = (text) => {
    return 'experience-item bullet-point';
  };

  const formatText = (text) => {
    // Remove any bullet points or special characters from the beginning
    return text.replace(/^[•⚡✨\s]+/, '');
  };

  return (
    <>
    <div className='Experience-card'>
      <div className='Experience-card-header'>
          <div className="company-info">
              <a href={props.link} target="_blank" rel="noopener noreferrer">
                  <strong className="company-name">{props.componyName}</strong>
              </a>
              <span className="designation">{props.designation}</span>
          </div>
          <span className="time-period">{props.time}</span>
     </div>
     
     <div className='Experience-card-description'>
      <ul className="experience-list">
          {
              props.desc["description"].map((data, id) => (
                  <li key={id} className={getItemClass(data)}>
                      {formatText(data)}
                  </li>
              ))
          }
      </ul>
     </div>

    </div>
    </>
  )
}
