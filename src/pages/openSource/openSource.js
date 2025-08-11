import React from 'react'
import OpenSourceComponent from '../../components/openSource/openSource.tsx'
import Header from '../../components/header/Header.js'
import Footer from '../../components/footer/footer.js'
import { Helmet } from 'react-helmet'

export default function OpenSource() {
  return (
    <>
      <Helmet>
        <title>Gopal Goyal - Open Source Contributions | GitHub Projects & Community Involvement</title>
        <meta name="description" content="Gopal Goyal's open source contributions and GitHub projects. Active contributor to AI/ML, full-stack development, and machine learning projects. View repositories and contributions." />
        <meta name="keywords" content="Gopal Goyal open source, GitHub contributions, open source projects, AI/ML contributions, machine learning projects, React contributions, Python open source" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gopal Goyal - Open Source Contributions | GitHub Projects & Community Involvement" />
        <meta property="og:description" content="Gopal Goyal's open source contributions and GitHub projects. Active contributor to AI/ML, full-stack development, and machine learning projects." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://gopalgoyal.com/opensource" />
        <meta property="twitter:title" content="Gopal Goyal - Open Source Contributions | GitHub Projects & Community Involvement" />
        <meta property="twitter:description" content="Gopal Goyal's open source contributions and GitHub projects. Active contributor to AI/ML, full-stack development, and machine learning projects." />
        <link rel="canonical" href="https://gopalgoyal.com/opensource" />
        
        {/* Structured Data for Open Source */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Gopal Goyal",
            "jobTitle": "Software Engineer",
            "url": "https://gopalgoyal.com",
            "sameAs": [
              "https://github.com/gopalgoyal2002"
            ],
            "knowsAbout": [
              "Open Source Development",
              "GitHub Contributions",
              "AI/ML Projects",
              "Machine Learning",
              "Full-Stack Development",
              "React.js",
              "Python",
              "Community Involvement"
            ],
            "hasOccupation": {
              "@type": "Occupation",
              "name": "Software Engineer",
              "description": "Active open source contributor and software developer"
            }
          })}
        </script>
      </Helmet>
      <Header/>
      <OpenSourceComponent/>
      <Footer/>
    </>
  )
}
