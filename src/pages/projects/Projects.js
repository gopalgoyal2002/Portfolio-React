import React from 'react'
import Project from '../../components/projects/project'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/footer'
import { Helmet } from 'react-helmet'

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>Gopal Goyal - Projects Portfolio | AI/ML & Full-Stack Development Projects</title>
        <meta name="description" content="Explore Gopal Goyal's portfolio of AI/ML projects, full-stack web applications, and innovative software solutions. View live demos and GitHub repositories." />
        <meta name="keywords" content="Gopal Goyal projects, AI/ML projects, full-stack development, React projects, Python projects, machine learning projects, web development portfolio" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gopal Goyal - Projects Portfolio | AI/ML & Full-Stack Development Projects" />
        <meta property="og:description" content="Explore Gopal Goyal's portfolio of AI/ML projects, full-stack web applications, and innovative software solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gopalgoyal.com/projects" />
        <meta property="twitter:title" content="Gopal Goyal - Projects Portfolio | AI/ML & Full-Stack Development Projects" />
        <meta property="twitter:description" content="Explore Gopal Goyal's portfolio of AI/ML projects, full-stack web applications, and innovative software solutions." />
        <link rel="canonical" href="https://gopalgoyal.com/projects" />
        
        {/* Structured Data for Projects */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Gopal Goyal's Project Portfolio",
            "description": "Collection of AI/ML and full-stack development projects",
            "url": "https://gopalgoyal.com/projects",
            "numberOfItems": 10,
            "itemListElement": [
              {
                "@type": "SoftwareApplication",
                "name": "AI-Powered Document Management System",
                "description": "Machine learning-based document processing and management solution",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web-based",
                "programmingLanguage": "Python, React, Node.js"
              },
              {
                "@type": "SoftwareApplication",
                "name": "Full-Stack Web Applications",
                "description": "Modern web applications built with React, Node.js, and cloud technologies",
                "applicationCategory": "WebApplication",
                "operatingSystem": "Web-based",
                "programmingLanguage": "JavaScript, React, Node.js"
              }
            ]
          })}
        </script>
      </Helmet>
      <Header/>
      <Project/>
      <Footer/>
    </>
  )
}
