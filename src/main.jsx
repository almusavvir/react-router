import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const Home = () => {
  return (
    <h1>Welcome to the Home Page</h1>
  )
}

const About = () => {
  return (
    <h1>About Us</h1>
  )
}

const Profile = () => {
  return (
    <h1>Profile</h1>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
