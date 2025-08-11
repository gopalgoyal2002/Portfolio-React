import React from "react";
import "./App.css";
import Main from "./containers/Main";
import { Helmet } from "react-helmet";

function App() {
  return (
    <>
      <Helmet>
        {/* Primary Meta Tags */}
        <title>Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer</title>
        <meta name="title" content="Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer" />
        <meta name="description" content="Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies. MSc from IIT Bombay. 12+ successful Upwork projects with 5-star ratings." />
        <meta name="keywords" content="Gopal Goyal, Software Engineer, AI/ML Developer, Full-Stack Developer, React Developer, Python Developer, IIT Bombay, Machine Learning, Cloud Computing, AWS, Upwork Freelancer" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="author" content="Gopal Goyal" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gopalgoyal.com/" />
        <meta property="og:title" content="Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer" />
        <meta property="og:description" content="Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies. MSc from IIT Bombay. 12+ successful Upwork projects with 5-star ratings." />
        <meta property="og:image" content="https://gopalgoyal.com/og-image.jpg" />
        <meta property="og:site_name" content="Gopal Goyal Portfolio" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://gopalgoyal.com/" />
        <meta property="twitter:title" content="Gopal Goyal - Software Engineer | AI/ML Expert | Full-Stack Developer" />
        <meta property="twitter:description" content="Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies. MSc from IIT Bombay." />
        <meta property="twitter:image" content="https://gopalgoyal.com/twitter-image.jpg" />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#667eea" />
        <meta name="msapplication-TileColor" content="#667eea" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Gopal Goyal Portfolio" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://gopalgoyal.com/" />
        
        {/* Favicon and App Icons */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Structured Data for Rich Snippets */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Gopal Goyal",
            "jobTitle": "Software Engineer",
            "worksFor": {
              "@type": "Organization",
              "name": "Zeon AI Labs"
            },
            "alumniOf": {
              "@type": "Organization",
              "name": "Indian Institute of Technology Bombay"
            },
            "description": "Professional Software Engineer specializing in AI/ML, Full-Stack Development, and Cloud Technologies",
            "url": "https://gopalgoyal.com",
            "sameAs": [
              "https://github.com/gopalgoyal2002",
              "https://www.linkedin.com/in/gopal-goyal-863981175/"
            ],
            "knowsAbout": [
              "Artificial Intelligence",
              "Machine Learning",
              "Full-Stack Development",
              "React.js",
              "Node.js",
              "Python",
              "AWS",
              "Cloud Computing"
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
      <div>
        <Main/>
      </div>
    </>
  );
}

export default App;
