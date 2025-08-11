import React, { Component } from 'react'
import { Routes, Route, BrowserRouter } from "react-router-dom"
import Home from "../pages/home/HomeComponent";
import EducationPage from "../pages/education/EducationComponent"
import Contact from '../pages/contact/contact';
import Projects from '../pages/projects/Projects';
import Experience from '../pages/experience/Experience';
import Skills from '../pages/skills/skills';
import OpenSource from '../pages/openSource/openSource.js';
import Articles from '../pages/articles/Articles';

export default class Main extends Component {
  
  render() {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/home" element={<Home/>} />
          <Route path="/education" element={<EducationPage/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/experience" element={<Experience/>} />
          <Route path="/skills" element={<Skills/>} />
          <Route path="/opensource" element={<OpenSource/>} />
          <Route path="/articles" element={<Articles/>} />
          <Route path="/articles/:articleSlug" element={<Articles/>} />
        </Routes>
      </BrowserRouter>
    );
  }
}


