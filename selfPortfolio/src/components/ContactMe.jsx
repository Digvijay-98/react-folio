// import React from 'react'

const ContactMe = () => {
    return (
        <>
            <h1 className="contactHead">Contact Me</h1>
        <div className="container w-50 p-5 m-4 my-5" style={{backgroundColor: "rgba(243, 253, 158, 0.8)"}}>       
            <form action="">

                <div className="mb-3">
                    <label htmlFor="exampleFormControlInput1" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
                </div>
                <div className="mb-3">
                    <label for="exampleFormControlTextarea1" className="form-label">Example textarea</label>
                    <textarea className="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
                </div>

            </form>
            </div> 
        </>
    )
}

export default ContactMe