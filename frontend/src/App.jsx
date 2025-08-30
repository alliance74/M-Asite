import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar'
import './index.css'
import Homepage from './pages/homepage';


function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main >
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/service" element={<div>Service Page</div>} />
            <Route path="/use-case" element={<div>Use Case Page</div>} />
            <Route path="/price" element={<div>Price Page</div>} />
            <Route path="/blog" element={<div>Blog Page</div>} />
            <Route path="/contact" element={<div>Contact Page</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
