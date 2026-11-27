// import React from 'react'
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa";

const ProjectList = ({ projectsList =[] }) => {
    console.log( "project list:", projectsList);
    
    return (
        <>
            <hr />
            <h2 className="headingTwo">Project Lists</h2>
            <div className="container">
                <div className="row justify-content-center align-items-center g-2">
                    {
                    projectsList?.map((prod, i) => (
                        <div className="col" key={i}>
                            <div className="card" style={{ width: '18rem', backgroundColor: "#fadede"}}>
                                <img src={prod.image} className="card-img-top" alt={prod.title} 
                                style={{height:"10rem"}}/>
                                <div className="card-body">
                                    <h5 className="card-title">{prod.title}</h5>
                                    <p className="card-text"><span className='badge text-bg-success'>{prod.category}</span> </p>
                                    
                                    <p>
                                        
                                       <a href={prod.githubLink} target='_blank'
                                       rel="noopener noreferrer" 
                                       title="go to github"
                                       className='proListIcon'> <FaGithub />  </a> 

                                       <a href={prod.liveLink} target='_blank'
                                       rel="noopener noreferrer"
                                       title="go to demo"
                                        className="proListIcon">  <FaLocationArrow /></a>
                                    </p>
                                    <Link to={`/projects/${prod.id}`} className="btn btn-outline-primary">Read more</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default ProjectList