import React from 'react'
import SkillsComponent from '../../components/skills/skillsComponent'
import Footer from '../../components/footer/footer'
import Header from '../../components/header/Header'
import { Helmet } from 'react-helmet'

export default function Skills() {
  return (
    <>
      <Helmet>
        <title>Gopal Goyal - Technical Skills | AI/ML, Full-Stack Development & Cloud Technologies</title>
        <meta name="description" content="Gopal Goyal's technical skills in AI/ML, full-stack development, React.js, Node.js, Python, AWS, and cloud technologies. Expert software engineer with IIT Bombay background." />
        <meta name="keywords" content="Gopal Goyal skills, AI/ML skills, full-stack development skills, React.js developer, Python developer, AWS developer, machine learning skills, cloud computing skills" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gopal Goyal - Technical Skills | AI/ML, Full-Stack Development & Cloud Technologies" />
        <meta property="og:description" content="Gopal Goyal's technical skills in AI/ML, full-stack development, React.js, Node.js, Python, AWS, and cloud technologies." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://gopalgoyal.com/skills" />
        <meta property="twitter:title" content="Gopal Goyal - Technical Skills | AI/ML, Full-Stack Development & Cloud Technologies" />
        <meta property="twitter:description" content="Gopal Goyal's technical skills in AI/ML, full-stack development, React.js, Node.js, Python, AWS, and cloud technologies." />
        <link rel="canonical" href="https://gopalgoyal.com/skills" />
        
        {/* Structured Data for Skills */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Gopal Goyal",
            "jobTitle": "Software Engineer",
            "knowsAbout": [
              "Artificial Intelligence",
              "Machine Learning",
              "Full-Stack Development",
              "React.js",
              "Node.js",
              "Python",
              "JavaScript",
              "HTML/CSS",
              "AWS",
              "Cloud Computing",
              "MongoDB",
              "SQL",
              "FastAPI",
              "Django",
              "TensorFlow",
              "Scikit-learn",
              "NLP",
              "Docker"
            ],
            "hasCredential": [
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Degree",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "Indian Institute of Technology Bombay"
                }
              }
            ]
          })}
        </script>
      </Helmet>
      <Header/>
      <SkillsComponent/>
      <Footer/>
    </>
  )
}
