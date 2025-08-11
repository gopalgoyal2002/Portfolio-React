import React from "react";
import "./greeting.css";
import Button from '@mui/material/Button';
import my_image from '../../assests/images/IMG_2122.jpg'

export default function Greeting() {

  return (
    <div className="greeting-main">
      
      <div className="main-first">
        <div className="aboutme">
          
          <span className="myname">Gopal Goyal</span>
          <br/>
          <span className="mytitle">Software Engineer at Zeon AI Labs</span>
          <br/>
          <br/>
          <p className="aboutme-text" >
          Passionate Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies. 
          I build innovative solutions that make a real difference in the world.
          </p>
          <br/>
          <p className="aboutme-subtext">
          MSc in Physics from IIT Bombay | 12+ Upwork Projects with 5-star ratings | 
          Expert in React, Node.js, Python, AWS, and Machine Learning
          </p>
          <br/>
          <br/>
          <a href="https://drive.google.com/file/d/1ZdtQtzbD3NmRlQOcoCAlaeAYeJmWpXuO/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{textDecoration:"None"}}>
          <Button  className="resume-btn" variant="contained">Download Resume</Button>
          </a>
          
        </div>
      </div>
     
      <div className="main-second">
        <img className='myimage' src={my_image} alt="my_pic"/>
      </div>
      
    </div>
  );
}
