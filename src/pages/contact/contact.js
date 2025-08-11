import React from 'react'
import ContactComponent from '../../components/contact/contact'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/footer'
import { Helmet } from 'react-helmet'

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Gopal Goyal - Contact | Software Engineer | AI/ML Expert | Get In Touch</title>
        <meta name="description" content="Contact Gopal Goyal - Software Engineer specializing in AI/ML and Full-Stack Development. Get in touch for collaboration, job opportunities, or technical discussions." />
        <meta name="keywords" content="contact Gopal Goyal, software engineer contact, AI/ML developer contact, full-stack developer contact, hire Gopal Goyal, collaboration opportunities" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gopal Goyal - Contact | Software Engineer | AI/ML Expert | Get In Touch" />
        <meta property="og:description" content="Contact Gopal Goyal - Software Engineer specializing in AI/ML and Full-Stack Development. Get in touch for collaboration, job opportunities, or technical discussions." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://gopalgoyal.com/contact" />
        <meta property="twitter:title" content="Gopal Goyal - Contact | Software Engineer | AI/ML Expert | Get In Touch" />
        <meta property="twitter:description" content="Contact Gopal Goyal - Software Engineer specializing in AI/ML and Full-Stack Development. Get in touch for collaboration, job opportunities, or technical discussions." />
        <link rel="canonical" href="https://gopalgoyal.com/contact" />
        
        {/* Structured Data for Contact */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Gopal Goyal",
            "jobTitle": "Software Engineer",
            "description": "Software Engineer specializing in AI/ML and Full-Stack Development",
            "url": "https://gopalgoyal.com",
            "telephone": "+919685260286",
            "email": "gopalgoyal612002@gmail.com",
            "sameAs": [
              "https://github.com/gopalgoyal2002",
              "https://www.linkedin.com/in/gopal-goyal-863981175/"
            ],
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "India"
            }
          })}
        </script>
      </Helmet>
      <Header/>
      <ContactComponent/>
      <Footer/>
    </>
  )
}
