import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Particles from "tsparticles";
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
  Route,
} from 'react-router-dom'

import ErrorPage from './routes/ErrorPage.jsx'
import Projects from './routes/Projects.jsx'
import Contact from './routes/Contact.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement:<ErrorPage/>,
    children: [
  {
path:"projects",
element:<Projects/>
  },
  {
    path:"contact",
    element:<Contact/>
  }
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
