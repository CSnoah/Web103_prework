import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
// import './index.css'
import App from './pages/App.jsx'
import Creator from './components/Creator.jsx'
import Creators from './pages/Creators.jsx'
import AddCreator from './pages/AddCreator.jsx'
import EditCreator from './pages/EditCreator.jsx'
import ViewCreator from './pages/ViewCreator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route path="/" element={< App />} />
            <Route path="/creators" element={< Creators/>} />
            <Route path="/addCreator" element={< AddCreator/>} />
            <Route path="/viewCreator/:id" element={< ViewCreator/>} />
            <Route path="/editCreator/:id" element={< EditCreator/>} />
        </Routes>
    </BrowserRouter>
    {/* <App /> */}
  </StrictMode>,
)
