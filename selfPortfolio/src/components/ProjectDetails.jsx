// import React from 'react'
import { projectsDetails } from "../data.js";
import { useParams } from "react-router-dom";

const ProjectDetails = () => {
    const {PID} = useParams()
    console.log(PID);
    console.log(projectsDetails);
    const projec = projectsDetails.find((p)=>p.projectId.PID)
    console.log(projec);
    

  return (
    <>
    <div>ProjectDetails</div>
    <h1>{PID}</h1>
    <h2>{projec?.title}</h2>
    <h2>{projec?.overview}</h2>
    </>
  )
}

export default ProjectDetails