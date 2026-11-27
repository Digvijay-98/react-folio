// import React from 'react'

const Certificates = ({ data }) => {
    return (
        <>
        
        <hr />
            <h2 className="headingTwo">Certificates</h2>
            <div className="container" >
                <div className="row justify-content-centre align-item-center g-2">
                    {
                        data.map((cer, i) => (
                            <div className="col" key={i}>
                                <div className="card text-bg-primary mb-3" style={{maxWidth: "18rem"}}>
                                    <div className="card-header" >{cer.title}</div>
                                    <div className="card-body">
                                        <h5 className="card-title">{cer.organization}</h5>
                                        <p className="card-text"> </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Certificates