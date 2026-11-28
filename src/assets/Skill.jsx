import React from 'react'
import { FaHtml5, FaCss3, FaJs, FaReact, FaNodeJs, FaPython } from "react-icons/fa";
import { SiExpress, SiMongodb, SiTailwindcss } from "react-icons/si";
import "./style/Skill.css"

function Skill() {
  const frontendSkills = [
    { name: "HTML5",        icon: <FaHtml5 /> },
    { name: "CSS3",         icon: <FaCss3 /> },
    { name: "JavaScript",   icon: <FaJs /> },
    { name: "React.js",     icon: <FaReact /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  ];

  const backendSkills = [
    { name: "Node.js",    icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "MongoDB",    icon: <SiMongodb /> },
    { name: "Python",     icon: <FaPython /> },
  ];

  return (
    <div className='skill'>

      <div className='skill-title'>
        <h2>Skills</h2>
      </div>

      <div className='skill-list'>

        <div className='skill-category'>
          <p className='skill-label'>Frontend</p>
          <div className='skill-div'>
            {frontendSkills.map((item, index) => (
              <div className='skill-card' key={index}>
                <div className='skill-icon'>{item.icon}</div>
                <div className='skill-name'>
                  <h3>{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className='skill-category'>
          <p className='skill-label'>Backend &amp; Database</p>
          <div className='skill-div'>
            {backendSkills.map((item, index) => (
              <div className='skill-card' key={index}>
                <div className='skill-icon'>{item.icon}</div>
                <div className='skill-name'>
                  <h3>{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  )
}

export default Skill
