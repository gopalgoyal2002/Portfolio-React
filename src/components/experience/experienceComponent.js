import React from 'react'
import './experience.css'
import ExperienceCard from './experienceCard'
import { experience } from '../../data'

export default function ExperienceComponent() {
  return (
    <div className="experience-section">
      <h2 className="section-title">Professional Experience</h2>
      <div className='Experience'>
        {
            experience["experience"].map((data,id)=>(
            <div key={id}>
            <ExperienceCard 
              time={data.time} 
              desc={data.desc}  
              componyName={data.componyName} 
              link={data.link} 
              designation={data.Designation}
            />
            </div>
        ))
        }
      </div>
    </div>
  )
}
