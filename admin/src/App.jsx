import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './componets/Navbar/Navbar'
import Sidebar from './componets/Sidebar/Sidebar'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  const url = "http://localhost:5000"
  return (
    <div>
      <Navbar/>
      <ToastContainer />
      <hr/>
      <div className="app-content">
        <Sidebar />
        <div>
          <Routes>
            <Route path="/add" element={<Add url={url} />}/>
            <Route path="/list" element={<List url={url} />} />
            <Route path="/orders" element={<Orders url={url} />} />
          </Routes>
        </div>
      </div>
      </div>
  )
}

export default App



