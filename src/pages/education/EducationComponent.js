import React from 'react'
import Education from '../../components/education/education'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/footer'
import { Helmet } from 'react-helmet'

export default function EducationPage() {
  return (
    <>
      <Helmet>
        <title>Gopal Goyal - Education | MSc Physics IIT Bombay | Academic Background</title>
        <meta name="description" content="Gopal Goyal's educational background: MSc in Physics from IIT Bombay (CGPA 7.56), BSc from University of Rajasthan. Expert software engineer with strong academic foundation." />
        <meta name="keywords" content="Gopal Goyal education, IIT Bombay, MSc Physics, University of Rajasthan, software engineer education, IIT graduate, physics background, academic credentials" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gopal Goyal - Education | MSc Physics IIT Bombay | Academic Background" />
        <meta property="og:description" content="Gopal Goyal's educational background: MSc in Physics from IIT Bombay (CGPA 7.56), BSc from University of Rajasthan." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://gopalgoyal.com/education" />
        <meta property="twitter:title" content="Gopal Goyal - Education | MSc Physics IIT Bombay | Academic Background" />
        <meta property="twitter:description" content="Gopal Goyal's educational background: MSc in Physics from IIT Bombay (CGPA 7.56), BSc from University of Rajasthan." />
        <link rel="canonical" href="https://gopalgoyal.com/education" />
        
        {/* Structured Data for Education */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Gopal Goyal",
            "alumniOf": [
              {
                "@type": "Organization",
                "name": "Indian Institute of Technology Bombay",
                "description": "Premier engineering institute in India"
              },
              {
                "@type": "Organization",
                "name": "University of Rajasthan",
                "description": "State university in Rajasthan, India"
              }
            ],
            "hasCredential": [
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Master's Degree",
                "name": "MSc in Physics",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "Indian Institute of Technology Bombay"
                },
                "validIn": "India",
                "credentialDate": "2023"
              },
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Bachelor's Degree",
                "name": "BSc in Physics Honors",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "University of Rajasthan"
                },
                "validIn": "India",
                "credentialDate": "2021"
              }
            ]
          })}
        </script>
      </Helmet>
      <Header/>
      <Education/>
      <Footer/>
    </>
  )
}
