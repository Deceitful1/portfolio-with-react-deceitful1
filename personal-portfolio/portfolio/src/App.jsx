import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { useLocation } from 'react-router-dom'

import './App.css'
import { Outlet } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  const location = useLocation();

  



  
  return (
    <>
 {console.log(location)
 }
    <header>
      <ul>
     <NavLink to={"/"}>Home</NavLink>
      <NavLink>Sobre mim</NavLink>
      <NavLink>Contato</NavLink>
      <NavLink to={"/projects"}>Projetos</NavLink>
      </ul>
    </header>
    <main>
    {location.pathname === "/" && <div className='main-container'>
 <div className='description'>
  <h1 id='main-title'>Bem vindo, Me Chamo Gabriel</h1>
  <p id='introduction'>Sou um Desenvolvedor Full Stack, formado em Análise e Desenvolvimento de Sistemas.</p>
  <p id='introduction-2'>Crio aplicações modernas utilizando React, Spring Boot e Angular</p>
 </div>
 <div className='main-banner'>
  <img src="../../public/me2.png" alt="a" id='profile-pic' />

 </div>
      
      </div>}
    <Outlet/>
    </main>
    <footer>
      <p>footer</p>
    </footer>
    </>
  )
}

export default App
