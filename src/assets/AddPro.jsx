import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import axios from 'axios';
import "./style/AddPro.css"

function AddPro({setCheck}) {
  
    const [prTitle, setTitle] = useState("");
    const [prDescription, setDescription] = useState('');
    const [prGithup, setGithup] = useState("");
    const [prNetlify, setDeploy] = useState('')
    const [password, setPassword] = useState('')

    useEffect(() => {
        document.body.classList.add('modal-open');
        return () => document.body.classList.remove('modal-open');
    }, []);

    const close = () => setCheck(true);

    const createProject = () => {
        if (password === "ezhil1903") {
            const data = { prTitle, prDescription, prGithup, prNetlify };
            axios.post("https://portfolio-api-ftmc.onrender.com/projects", data)
                .then(() => alert("Project saved successfully!"));
            close();
        } else {
            alert("Wrong password. Access denied.");
            close();
        }
    }

    return createPortal(
        <div className='projectAdd' onClick={(e) => e.target === e.currentTarget && close()}>
            <div className='addMenu'>
                <div className='addMenu-header'>
                    <h2>Add Project</h2>
                    <button id='close-btn' onClick={close}>✕</button>
                </div>
                <div className='addList'>
                    <input type='text' placeholder='Project title' onChange={(e) => setTitle(e.target.value)} />
                    <input type='text' placeholder='Project description' onChange={(e) => setDescription(e.target.value)} />
                    <input type='text' placeholder='GitHub link' onChange={(e) => setGithup(e.target.value)} />
                    <input type='text' placeholder='Deployed link' onChange={(e) => setDeploy(e.target.value)} />
                    <input type='password' placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
                    <button onClick={createProject}>Submit</button>
                </div>
            </div>
        </div>,
        document.body
    )
}

export default AddPro