import React from 'react'
import ExperienceComponent from '../../components/experience/experienceComponent'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/footer'
import { Helmet } from 'react-helmet'

export default function Experience() {
  return (
    <>
      <Helmet>
        <title>Gopal Goyal - Professional Experience | Software Engineer at Zeon AI Labs</title>
        <meta name="description" content="Gopal Goyal's professional experience as a Software Engineer at Zeon AI Labs, specializing in AI/ML development, full-stack solutions, and cloud technologies." />
        <meta name="keywords" content="Gopal Goyal experience, software engineer experience, AI/ML developer, Zeon AI Labs, machine learning experience, full-stack development experience" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gopal Goyal - Professional Experience | Software Engineer at Zeon AI Labs" />
        <meta property="og:description" content="Gopal Goyal's professional experience as a Software Engineer at Zeon AI Labs, specializing in AI/ML development and full-stack solutions." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://gopalgoyal.com/experience" />
        <meta property="twitter:title" content="Gopal Goyal - Professional Experience | Software Engineer at Zeon AI Labs" />
        <meta property="twitter:description" content="Gopal Goyal's professional experience as a Software Engineer at Zeon AI Labs, specializing in AI/ML development." />
        <link rel="canonical" href="https://gopalgoyal.com/experience" />
        
        {/* Structured Data for Experience */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Gopal Goyal",
            "jobTitle": "Software Engineer",
            "worksFor": {
              "@type": "Organization",
              "name": "Zeon AI Labs",
              "description": "AI/ML technology company"
            },
            "hasOccupation": {
              "@type": "Occupation",
              "name": "Software Engineer",
              "description": "Specializing in AI/ML development and full-stack solutions"
            },
            "knowsAbout": [
              "Artificial Intelligence",
              "Machine Learning",
              "Full-Stack Development",
              "React.js",
              "Node.js",
              "Python",
              "AWS",
              "Cloud Computing"
            ]
          })}
        </script>
      </Helmet>
      <Header/>
      <ExperienceComponent/>
      <Footer/>
    </>
  )
}
