// import React from 'react'
import selfimg from "../assets/selfimg.jpeg"
// import digvijaypdf from "../assets/DigvijayResume.pdf"

import "../index.css"
// import { Link } from "lucide-react"

const Header = ({data}) => {
  return (
    <div className='container' style={{height:"75vh"}}>
        <div className="row">
            <div className="col">
                <h1 className="text-centre customHeading">
                     {data.name}</h1>
                <p className="lead"> 
                    {data.about}
                 </p>
                {/* <button src={digvijaypdf} className="btn btn-success"> more Info</button> */}
            </div>
            <div className="col">
                <img src={selfimg} alt="self img" className='selfImage'/>
                {/* <Link to="{digvijaypdf}"> resume</Link> */}
            </div>

        </div>
    </div>
  )
}

export default Header