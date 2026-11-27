// import React from 'react'
import { getProjects } from "../Api/ProjectApi"
import { GrUpdate } from "react-icons/gr";
import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useEffect, useState } from "react"


const ProjectList = () => {
  const [projects, setProjects] = useState([])
  async function fetchData() {
    const data = await getProjects()
    setProjects(data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  console.log(projects);


  return (
    <>
      <h2>Pro</h2>

      <div className="container">
        <div className="container">
          <button className="btn btn-primary">Add New Projects</button>
        </div>
        <table className="table">
          <thead>
            <tr className="table-primary  ">
              <th scope="col">#</th>
              <th scope="col">project title</th>
              <th scope="col">Department</th>
              <th scope="col">Start Date</th>
              <th scope="col">End Date</th>
              <th scope="col">Priority</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>

            </tr>
          </thead>
          <tbody>
           {projects?.map((proj, i)=>(
            <tr key={i}>
              <td>{i+1}</td>
              <td>{proj.ProjectName}
                {/* <br /> <i> {proj.Details}</i> */}
              </td>
              <td>{proj.Department}</td>
              <td>{proj.startDate}</td>
              <td>{proj.EndDate}</td>
              <td>{proj.priority}</td>
              <td>{proj.status}</td>
              <td>
                {/* Action Buttons */}
                <button className="btn btn-primary me-2" title="update Status">
                  <GrUpdate />
                </button>
                <button className="btn btn-success me-2" title="edit Status">
                  <MdModeEditOutline />
                </button>
                <button className="btn btn-danger me-2" title="Delete status">
                  <MdDelete />
                </button>
              </td>
            </tr>
           ))}
          </tbody>
        </table>
      </div>
    </>)
}

export default ProjectList