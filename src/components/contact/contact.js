import React from "react";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import "./contact.css";
import CallIcon from '@mui/icons-material/Call';

export default function ContactComponent() {
  const Mailto = ({ email, subject, body, children }) => {
    return (
      <a
        href={`mailto:${email}?subject=${
          encodeURIComponent(subject) || ""
        }&body=${encodeURIComponent(body) || ""}`}
        className="contact-link"
      >
        {children}
      </a>
    );
  };

  return (
    <div className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact-subtitle">
        I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
      </p>
      
      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">
            <CallIcon className="icon" />
          </div>
          <div className="contact-info">
            <h3>Phone</h3>
            <a href="tel:+919685260286" className="contact-link">
              +91 9685260286
            </a>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <EmailIcon className="icon" />
          </div>
          <div className="contact-info">
            <h3>Email</h3>
            <Mailto
              email="gopalgoyal612002@gmail.com"
              subject="Hello from Portfolio"
              body="Hi Gopal, I came across your portfolio and would like to connect..."
            >
              gopalgoyal612002@gmail.com
            </Mailto>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <GitHubIcon className="icon" />
          </div>
          <div className="contact-info">
            <h3>GitHub</h3>
            <a 
              href="https://github.com/gopalgoyal2002" 
              target="_blank" 
              rel="noopener noreferrer"
              className="contact-link"
            >
              github.com/gopalgoyal2002
            </a>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <LinkedInIcon className="icon" />
          </div>
          <div className="contact-info">
            <h3>LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/gopal-goyal-863981175/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              linkedin.com/in/gopal-goyal
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
