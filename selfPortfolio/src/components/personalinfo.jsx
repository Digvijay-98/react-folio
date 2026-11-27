// import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Personalinfo = ({data}) => {
    return (
        
        <div className="container">
            <hr />
            {/* Heading */}
            <div className="text-center mb-5">
                <h2 className="headingTwo">About Me</h2>
                <p className="text-muted">
                    Get to know more about me
                </p>
            </div>
            <div className="row g-4 align-items-stretch"> 

                {/* Personal Information */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">

                            <h4 className="fw-bold mb-3">
                                {data.name}
                            </h4>

                            <h6 className="text-primary mb-4">
                                {data.title}
                            </h6>

                            <p className="text-muted">
                                {data.shortDescription}
                            </p>

                            <hr />

                            <div className="mb-3">
                                <i className="bi bi-briefcase-fill text-primary me-2"></i>
                                <strong>Designation:</strong>
                                <span className="text-muted ms-2">
                                    {data.designation}
                                </span>
                            </div>

                            <div className="mb-3">
                                <i className="bi bi-clock-fill text-primary me-2"></i>
                                <strong>Experience:</strong>
                                <span className="text-muted ms-2">
                                    {data.experience}
                                </span>
                            </div>

                            <div className="mb-3">
                                <i className="bi bi-envelope-fill text-primary me-2"></i>
                                <strong>Email:</strong>
                                <a
                                    href={`mailto:${data.email}`}
                                    className="text-decoration-none ms-2"
                                >
                                    {data.email}
                                </a>
                            </div>

                            <div className="mb-3">
                                <i className="bi bi-telephone-fill text-primary me-2"></i>
                                <strong>Phone:</strong>
                                <a
                                    href={`tel:${data.phone}`}
                                    className="text-decoration-none ms-2"
                                >
                                    {data.phone}
                                </a>
                            </div>

                            <div className="mb-3">
                                <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                                <strong>Location:</strong>
                                <span className="text-muted ms-2">
                                    {data.location}
                                </span>
                            </div>

                            <hr />

                            <a
                                href={data.socialLinks.github}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-dark"
                            >
                                <FaGithub />
                                <i className="bi bi-github me-2"></i>
                                GitHub Profile
                            </a>
                             <a
                                href={data.socialLinks.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
                            >
                                <FaLinkedin />
                                <i className="bi bi-github me-2"></i>
                                Linkedin 
                            </a>

                        </div>
                    </div>
                </div>

                {/* About and Skills */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">

                            <h4 className="fw-bold mb-3">
                                Who Am I?
                            </h4>

                            <p className="text-muted lh-lg">
                                {data.about}
                            </p>

                            <hr className="my-4" />

                            <h4 className="fw-bold mb-4">
                                Technical Skills
                            </h4>

                            <div className="d-flex flex-wrap gap-2">
                                {data.technologies.map(
                                    (tech, index) => (
                                        <span
                                            key={index}
                                            className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 fs-6"
                                        >
                                            {tech}
                                        </span>
                                    )
                                )}
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Personalinfo