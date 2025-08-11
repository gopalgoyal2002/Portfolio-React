import React, { Component } from "react";
import "./Header.css";
import { NavLink, Link } from "react-router-dom";

const onMouseEnter = (event, color) => {
  const el = event.target;
  el.style.backgroundColor = color;
};

const onMouseOut = (event) => {
  const el = event.target;
  el.style.backgroundColor = "transparent";
};

class Header extends Component {
  render() {
    return (
      <>
        <div className="main-header">
          <header className="header">
            <input className="menu-btn" type="checkbox" id="menu-btn" />
            <label className="menu-icon" htmlFor="menu-btn">
              <span className="navicon"></span>
            </label>
            <ul className="menu">
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/home"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/education"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Education & Portfolio
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/experience"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Experience
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/projects"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Projects
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/opensource"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Open Source
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/articles"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Articles
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/skills"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Skills
                </NavLink>
              </li>
              <li>
                <NavLink 
                  className="nav"
                  activeClassName="nav active"
                  to="/contact"
                  onMouseEnter={(event) => onMouseEnter(event)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Contact Me
                </NavLink>
              </li>
            </ul>
          </header>
        </div>
      </>
    );
  }
}

export default Header;
