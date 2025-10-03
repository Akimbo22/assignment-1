// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

import './App.css'
// Importing from the react-router-dom, in order to connect multiple pages
import { HashRouter, Routes, Route } from 'react-router-dom'
import { Home } from './Pages/Home'
import { AboutMe } from './Pages/AboutMe'
import { Projects } from './Pages/Projects'
import { Services } from './Pages/Services'
import { ContactMe } from './Pages/ContactMe'
// Importing the layout in order to create the navbar
import { Layout } from './Layout'

// The below function is for creating the navbar and connecting the main pages together
function App() {

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/about-me" element={<AboutMe/>}/>
          <Route path="/projects" element={<Projects/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/contact-me" element={<ContactMe/>}/>
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
