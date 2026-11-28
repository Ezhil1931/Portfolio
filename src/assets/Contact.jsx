import React from 'react'
import './style/Contact.css'
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaPhone } from "react-icons/fa6";

function Contact() {
  return (
    <div className='contact'>
      <div className='contact-inner'>
        <div className='contact-title'>
          <h2>Contact</h2>
        </div>
        <ul className='con-list'>
          <li>
            <a href='tel:+919489020839'>
              <span id='con-icon'><FaPhone /></span>
              <span>+91 94890 20839</span>
            </a>
          </li>
          <li>
            <a href='mailto:ezhilarasan19302@gmail.com' target='_blank' rel="noreferrer">
              <span id='con-icon1'><SiGmail /></span>
              <span>Gmail</span>
            </a>
          </li>
          <li>
            <a href='https://linkedin.com/in/ezhil-arasan007' target='_blank' rel="noreferrer">
              <span id='con-icon1'><FaLinkedin /></span>
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a href='https://github.com/Ezhil1931' target='_blank' rel="noreferrer">
              <span id='con-icon1'><FaGithub /></span>
              <span>GitHub</span>
            </a>
          </li>
        </ul>
        <p className='contact-footer'>© {new Date().getFullYear()} Ezhil Arasan. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Contact
