import React, { Component } from "react";
import { Helmet } from "react-helmet";
import Greeting from "../../components/greetings/greeting";
import Header from "../../components/header/Header";
import WhatIdo from "../../components/whatIDo/whatIdo";
import Footer from "../../components/footer/footer"
import Education from "../../components/education/education";
import ContactComponent from "../../components/contact/contact";
import Project from "../../components/projects/project";
import ExperienceComponent from "../../components/experience/experienceComponent";
import SkillsComponent from "../../components/skills/skillsComponent";
import OpenSourceComponent from "../../components/openSource/openSource.tsx";
import Certifications from "../../components/certifications/certifications";

class Home extends Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer</title>
          <meta name="description" content="Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies. MSc from IIT Bombay. 12+ successful Upwork projects with 5-star ratings." />
          <meta name="keywords" content="Gopal Goyal, Software Engineer, AI/ML Developer, Full-Stack Developer, React Developer, Python Developer, IIT Bombay, Machine Learning, Cloud Computing, AWS, Upwork Freelancer" />
          <meta name="robots" content="index, follow" />
          <meta property="og:title" content="Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer" />
          <meta property="og:description" content="Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies. MSc from IIT Bombay." />
          <meta property="og:type" content="profile" />
          <meta property="og:url" content="https://gopalgoyal.com/" />
          <meta property="twitter:title" content="Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer" />
          <meta property="twitter:description" content="Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies." />
          <link rel="canonical" href="https://gopalgoyal.com/" />
        </Helmet>
        <Header />
        <Greeting/>
        <WhatIdo/>
        <ExperienceComponent/>
        <Project/>
        <OpenSourceComponent/>
        <Certifications/>
        <SkillsComponent/>
        <Education/>
        <ContactComponent/>
        <Footer/>
      </>
    );
  }
}

export default Home;
