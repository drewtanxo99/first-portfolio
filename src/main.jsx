
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './assets/Components/Layout'
import Hero from './assets/Components/Hero'
import About from './assets/Components/About'
import Skill from './assets/Components/Skill'
import Projects from './assets/Components/Projects'
import Contact from './assets/Components/Contact'




createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={ <Layout/>}>
        <Route index element ={<Hero/>}/>
        <Route path='about' element ={<About/>}/>
        <Route path='skills' element ={<Skill/>}/>
        <Route path='projects' element ={<Projects/>}/>
        <Route path='contact' element ={<Contact/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
)
