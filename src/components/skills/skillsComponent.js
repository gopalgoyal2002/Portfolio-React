import React from "react";
import "./skills.css";
import css from "../../assests/icons/CSS.png";
import html from "../../assests/icons/HTML.png";
import js from "../../assests/icons/java-script.png";
import react from "../../assests/icons/react.png";
import node from "../../assests/icons/nodejs.png";
import django from "../../assests/icons/djanog.png";
import fastapi from "../../assests/icons/fastapi.svg";
import sql from "../../assests/icons/sql-server.png";
import mongo from "../../assests/icons/mongo.png";
import lambda from "../../assests/icons/lambda.png";
import s3 from "../../assests/icons/s3.png";
import aws from "../../assests/icons/aws.png";
import bigquery from "../../assests/icons/big query.jpg";
import ec2 from "../../assests/icons/ec2.png";
import python from "../../assests/icons/python.png";
import skitlearn from "../../assests/icons/skitlearn.png";
import tf from "../../assests/icons/tf.png";
import nlp from "../../assests/icons/nlp.png";

export default function SkillsComponent() {
  return (
    <div className="skills-section">
      <h2 className="section-title">Skills & Technologies</h2>
      <div className="skills">
        <div className="skills-div">
          <div>
            <p className="web_skills_p">Programming Languages</p>
          </div>
          <div className="icons-div">
            <div className="container">
              <img src={python} alt="Python" className="image" />
              <div className="overlay">
                <div className="text">Python</div>
              </div>
            </div>
            <div className="container">
              <img src={js} alt="JavaScript" className="image" />
              <div className="overlay">
                <div className="text">JavaScript</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="C++" className="image" />
              <div className="overlay">
                <div className="text">C++</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="skills-div">
          <div>
            <p className="web_skills_p">Web Technologies</p>
          </div>
          <div className="icons-div">
            <div className="container">
              <img src={html} alt="HTML" className="image" />
              <div className="overlay">
                <div className="text">HTML</div>
              </div>
            </div>
            <div className="container">
              <img src={css} alt="CSS" className="image" />
              <div className="overlay">
                <div className="text">CSS</div>
              </div>
            </div>
            <div className="container">
              <img src={react} alt="React" className="image" />
              <div className="overlay">
                <div className="text">ReactJs</div>
              </div>
            </div>
            <div className="container">
              <img src={node} alt="Node.js" className="image" />
              <div className="overlay">
                <div className="text">Node.js</div>
              </div>
            </div>
            <div className="container">
              <img src={fastapi} alt="FastAPI" className="image" />
              <div className="overlay">
                <div className="text">FastAPI</div>
              </div>
            </div>
            <div className="container">
              <img src={django} alt="Django" className="image" />
              <div className="overlay">
                <div className="text">Django</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="skills-div">
          <div>
            <p className="web_skills_p">Databases & Storage</p>
          </div>
          <div className="icons-div">
            <div className="container">
              <img src={sql} alt="SQL" className="image" />
              <div className="overlay">
                <div className="text">SQL</div>
              </div>
            </div>
            <div className="container">
              <img src={mongo} alt="MongoDB" className="image" />
              <div className="overlay">
                <div className="text">MongoDB</div>
              </div>
            </div>
            <div className="container">
              <img src={bigquery} alt="BigQuery" className="image" />
              <div className="overlay">
                <div className="text">BigQuery</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="ElasticSearch" className="image" />
              <div className="overlay">
                <div className="text">ElasticSearch</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="Pinecone" className="image" />
              <div className="overlay">
                <div className="text">Pinecone</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="skills-div">
          <div>
            <p className="web_skills_p">Cloud & DevOps</p>
          </div>
          <div className="icons-div">
            <div className="container">
              <img src={aws} alt="AWS" className="image" />
              <div className="overlay">
                <div className="text">AWS</div>
              </div>
            </div>
            <div className="container">
              <img src={s3} alt="S3" className="image" />
              <div className="overlay">
                <div className="text">S3</div>
              </div>
            </div>
            <div className="container">
              <img src={lambda} alt="Lambda" className="image" />
              <div className="overlay">
                <div className="text">Lambda</div>
              </div>
            </div>
            <div className="container">
              <img src={ec2} alt="EC2" className="image" />
              <div className="overlay">
                <div className="text">EC2</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="Docker" className="image" />
              <div className="overlay">
                <div className="text">Docker</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="ECS" className="image" />
              <div className="overlay">
                <div className="text">ECS</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="skills-div">
          <div>
            <p className="web_skills_p">AI/ML & NLP</p>
          </div>
          <div className="icons-div">
            <div className="container">
              <img src={python} alt="Python" className="image" />
              <div className="overlay">
                <div className="text">Python</div>
              </div>
            </div>
            <div className="container">
              <img src={nlp} alt="NLP" className="image" />
              <div className="overlay">
                <div className="text">NLP</div>
              </div>
            </div>
            <div className="container">
              <img src={skitlearn} alt="Scikit-learn" className="image" />
              <div className="overlay">
                <div className="text">Scikit-learn</div>
              </div>
            </div>
            <div className="container">
              <img src={tf} alt="TensorFlow" className="image" />
              <div className="overlay">
                <div className="text">TensorFlow</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="LLMs" className="image" />
              <div className="overlay">
                <div className="text">LLMs</div>
              </div>
            </div>
            <div className="container">
              <img src={html} alt="OpenAI" className="image" />
              <div className="overlay">
                <div className="text">OpenAI</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
