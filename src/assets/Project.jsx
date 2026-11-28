import React, { useEffect, useState } from 'react'
import "./style/Project.css"
import axios from 'axios';
import AddPro from './AddPro';

function Project() {

  
const [project, setProject] = useState([]);
const [addCheck,setAddCheck]=useState(true);
const [loading,setLoading]=useState(true);

useEffect(()=>{
  
axios.get("https://portfolio-api-ftmc.onrender.com/projects",)
.then(async(response)=>{

const data=await response.data;

setProject(data);
console.log(data);
setLoading(false);
})
.catch((err)=>{

console.log("Error fetching the data")
})

},[]) 


const[check,setCheck]=useState(true);

  return (
    <div>
      <div className='project-title'>
        <h2 onDoubleClick={() => setCheck(false)}>Projects</h2>
      </div>

      <div className='project-list'>
        {check ? (<></>) : (<AddPro setCheck={setCheck} />)}

        {loading ? (
          <div className='loading'>
            <div className='load'></div>
            <h3>Loading</h3>
            <h4>Fetching projects...</h4>
          </div>
        ) : project.map((item, index) => (
          <div className='project-card' key={index}>
            <h3>{item.prTitle}</h3>
            <h4>{item.prDescription}</h4>
            <h5>GitHub: <a href={item.prGithup} target='_blank' rel="noreferrer">View Code</a></h5>
            <h5>Live Demo: <a href={item.prNetlify} target='_blank' rel="noreferrer">Open App</a></h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Project