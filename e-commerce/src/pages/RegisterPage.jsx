// import React from 'react'
import { Link } from 'react-router-dom'
import firstimg from '../assets/registerimg.webp'
import { useState } from 'react'

const RegisterPage = () => {
    const [name, setName] = useState()
    const [email, setEmail] = useState()
    const [passward, setPassward] = useState()
    function handleRegister(event) {
        event.preventDefault()
        console.log(name);
        console.log(email);
        console.log(passward);
        const payload ={
            name: name,
            email: email,
            passward: passward,
        }
        console.log(payload);
        localStorage.setItem('userStorage', JSON.stringify(payload))
        
    }




    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col">
                        <img src={firstimg} alt="" className='customImg' />
                    </div>
                    <div className="col">
                        <h2>Register here...</h2>
                        <form onSubmit={handleRegister}>
                            <div className="form-floating mb-3">
                                <input type="text" className="form-control"
                                    id="floatingInput" placeholder="User_Name"
                                    onChange={(v) => setName(v.target.value)} />
                                <label htmlFor="floatingInput">User Name</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="email" className="form-control"
                                    id="floatingInput" placeholder="name@example.com"
                                    onChange={(e) => setEmail(e.target.value)}
                                    required />
                                <label htmlFor="floatingInput">Email address</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="current-password" className="form-control"
                                    id="floatingPassword" placeholder="Password"
                                    onChange={(p) => setPassward(p.target.value)}
                                    required />
                                <label htmlFor="floatingPassword">Password</label>
                            </div>
                            <div className='text-center mt-3'>
                                <input type="submit" className="btn btn-primary me-3" value="Register" />
                                <Link to="/">If Already Register</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RegisterPage