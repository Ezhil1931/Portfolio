import React from 'react'
import './style/Education.css'

const educationData = [
  {
    institution: "Adhi College of Engineering & Technology",
    degree: "B.E. — Electronics & Communication Engineering",
    year: "July 2024",
    location: "India",
  },
  {
    institution: "Govt. Hr. Sec. School",
    degree: "12th Grade — State Board",
    year: "July 2020",
    location: "India",
  },
  {
    institution: "P.T.V.S Hr. Sec. School",
    degree: "10th Grade — State Board",
    year: "July 2018",
    location: "India",
  },
]

function Education() {
  return (
    <div className='education'>
      <div className='edu-title'>
        <h2>Education</h2>
      </div>

      <div className='edu-timeline'>
        {educationData.map((item, index) => (
          <div className='edu-card' key={index}>
            <div className='edu-dot'></div>
            <div className='edu-info'>
              <h3 className='edu-institution'>{item.institution}</h3>
              <p className='edu-degree'>{item.degree}</p>
              <p className='edu-meta'>{item.year} &nbsp;·&nbsp; {item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Education
