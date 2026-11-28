import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import {project} from "./projectModel.js"

const app=express();
const PORT = process.env.PORT || 3001;
const mongodbUrl = process.env.MONGODB_URL;

app.use(express.json());
app.use(cors());



app.get("/",async(req,res)=>{

    res.json({"message":"It works"})

})

app.get("/projects",async(req,res)=>{
const list=await project.find({});

res.send(list);


})
app.post('/projects',async(req,res)=>{

try{

    if(!req.body.prTitle||!req.body.prDescription||!req.body.prNetlify||!req.body.prGithup){

        res.send({"message":"Send the proper data"})
    }

const projectData={

    prTitle:req.body.prTitle,
    prDescription:req.body.prDescription,
    prGithup:req.body.prGithup,
    prNetlify:req.body.prNetlify

}
const projectList=await project.create(projectData);
return res.send(projectList);

}

catch(err){
console.error(err);
res.send({message:"Error posting the data"})
}

})





mongoose.connect(mongodbUrl)
.then(()=>{

    console.log("Portfolio database connected")
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    
    })
    
})
.catch((err)=>{

    console.log("Error connecting to the database");
})


