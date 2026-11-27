import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Certificates from './components/Certificates'
import ContactMe from './components/ContactMe.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/header'
import Personalinfo from './components/personalinfo'
// import ProjectList from './components/projectList'
import Skills from './components/Skills.jsx'
import { certificates, personalInfo, projectsList, skills } from './data.js'
import Navbar from './components/Navbar.jsx'
import ProjectDetails from './components/ProjectDetails.jsx'
import ProjectList from './components/ProjectList.jsx'


function App() {

  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Header data= {{name:personalInfo.name, about: personalInfo.about}}/>}></Route>
      {/* <Route path='/projects' element={<ProjectList ProjectsList={ projectsList}/>} ></Route> */}
      <Route path='/projects' element={<ProjectList projectsList={projectsList} />}/>
      <Route path='/projects/:PID' element={<ProjectDetails />} ></Route>
      <Route path='/certi' element={<Certificates data={certificates} />}></Route>
      <Route path='/skills' element={<Skills skills={skills} />}></Route>
      <Route path='/personalinfo' element={<Personalinfo data={personalInfo} />}></Route>
      <Route path='/contactMe' element={<ContactMe />}></Route>
    {/* <projectList  projectsList={projectsList}/> */}
    {/* <Certificates data={certificates} /> */}
    
    
    
    </Routes>
    <Footer />
    </ BrowserRouter>
  )
 
}

export default App
