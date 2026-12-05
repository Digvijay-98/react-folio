import { useEffect, useRef, useState} from 'react'
import firstimg from '../assets/registerimg.webp'
import { Link, useNavigate } from "react-router-dom"
import { ToastContainer } from 'react-toastify/unstyled'
import { toast } from 'react-toastify'

const Login = ({setLoggeduser}) => {
  const [email, setEmail] = useState()
  const [passward, setPassward] = useState()
  const [regUser, setRegUser] = useState()
  const navigate = useNavigate()
  const inputRef = useRef()


  function fetchUsers(){
    const regUser1 = JSON.parse(localStorage.getItem('userStorage'));
    console.log(regUser1);
    setRegUser(regUser1)
  }

  function handleLogin(event) {
    event.preventDefault()
    if (!regUser) {
      toast.error("No registered user found")
      return
    }
    if(email === regUser.email){
      if(passward === regUser.passward){
        setLoggeduser(regUser)
        navigate('/dash')
      }else{
        toast.error('wrong passward')
      }
    }else{
      toast.error("wrong email")
    }
  }

  useEffect (()=>{
      fetchUsers()
  }, [])

  useEffect(()=>{
    inputRef.current.focus()
  },[])
  



  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col">
            <img src={firstimg} alt="" className='customImg' />
          </div>
          <div className="col">
            <h2>Log In here...</h2>
            <form onSubmit={handleLogin}>

              <div className="form-floating mb-3">
                <input type="email" className="form-control"
                  id="floatingInput" placeholder="name@example.com"
                  onChange={(e) => setEmail(e.target.value)} 
                  ref={inputRef} />
                <label htmlFor="floatingInput">Email address</label>
                {/* <button type="button" onClick={handleFocus}>focus on email</button> */}
              </div>
              <div className="form-floating mb-3">
                <input type="current-password" className="form-control"
                  id="floatingPassword" placeholder="Password"
                  onChange={(p) => setPassward(p.target.value)} />
                <label htmlFor="floatingPassword">Password</label>
              </div>
              <div className='text-center mt-3'>
                <input type="submit" className="btn btn-primary me-3" value="log in" />
                <Link to="/reg">If Not Register</Link>
              </div>
            </form>
          </div>
        </div>
        <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
/>
      </div>
    </>
  )
}

export default Login