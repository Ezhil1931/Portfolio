import React from 'react'
import "./style/About.css"
import myPic from "./image/orange.jpeg"

function About() {
  return (
    <div className='about'>
      <div className='abt-title'>
        <h2>About Me</h2>
      </div>

      <div className='abt-content'>
        <div className='abt-img'>
          <img src={myPic} alt="Ezhil Arasan" />
        </div>

        <div className='abt-para'>
          <p className='abt-para-heading'>Who I Am</p>
          <p id='para'>
            I'm a passionate MERN stack developer with hands-on experience building full-stack web applications that are efficient, scalable, and user-centric. My core expertise spans MongoDB, Express.js, React, and Node.js, complemented by a strong command of HTML, CSS, and responsive design.
            <br /><br />
            On the backend, I architect robust RESTful APIs and server-side solutions that handle real-world workloads. On the frontend, I craft clean, accessible interfaces that deliver seamless experiences across all devices.
            <br /><br />
            I take pride in writing well-structured, maintainable code and am driven by challenging problems — always pushing to grow as an engineer.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
