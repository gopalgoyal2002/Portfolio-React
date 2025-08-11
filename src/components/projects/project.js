import React from 'react'
import './project.css'
import ProjectCard from './projectCard'
import { projects } from '../../data'

export default function Project() {
  return (
    <div className="projects-section">
      <h2 className="section-title">Projects</h2>
      <div className='project'>
        {projects["projects"].map((data,id)=>(
            <ProjectCard 
              key={id} 
              heading={data.Title} 
              desc={data.Desription} 
              github={data.github} 
              live={data.live}
            />
        ))}
      </div>
    </div>
  )
}
