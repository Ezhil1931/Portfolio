import React from 'react'
import myImg from "./image/myImg.png";
import { FaHtml5, FaCss3, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiExpress, SiMongodb, SiTailwindcss } from "react-icons/si";
import { FaRegHandPointRight } from 'react-icons/fa';
import './style/Header.css'

function Header() {
  return (
    <div className='header'>

      <div className='hd-title'>
        <div className='hd-name'>
          <h2 className='hd-greeting'>Hello, I'm</h2>
          <h1>Ezhil<br />Arasan</h1>
          <h2 className='hd-role'>Full Stack Web Developer</h2>
          <p className='hd-tagline'>Building scalable web experiences with the MERN stack</p>
          <h3>
            <FaRegHandPointRight id='hand' />
            <a href="https://drive.google.com/file/d/1G2tvdDbNMv92wk5jD8FxD_CzN4y9xauk/view?pli=1" target='_blank' rel="noreferrer">View Resume</a>
          </h3>
        </div>
      </div>

      <div className='hd-img'>
        <img src={myImg} id="img" alt="Ezhil Arasan" />
      </div>

      <div className='move-icon'>
        <marquee direction="left" id="icon">
          <FaHtml5 /> &nbsp;&nbsp; <FaCss3 /> &nbsp;&nbsp; <FaJs /> &nbsp;&nbsp; <FaReact /> &nbsp;&nbsp; <FaNodeJs /> &nbsp;&nbsp; <SiExpress /> &nbsp;&nbsp; <SiMongodb /> &nbsp;&nbsp; <SiTailwindcss />
        </marquee>
      </div>

    </div>
  )
}

export default Header