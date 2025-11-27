import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from '../UserComponents/Home'
import About from '../UserComponents/About'
import Contact from '../UserComponents/Contact'
import Header from '../UserComponents/Header'
import Login from '../UserComponents/Login'
import URegistration from '../UserComponents/URegistration'
import ManageProfile from '../UserComponents/ManageProfile'
import Shop from '../UserComponents/Shop'
import ConstexProvider from '../../../ConstexProvider'

export default function UserRouter() {
  return (
    <div>
      <Header/>
      <Routes>
      <Route path="/"  element={<Home/>}/>
      </Routes>

<ConstexProvider>
      <Routes>
        
        <Route path="/About"  element={<About/>}/>
        <Route path="/Contact"  element={<Contact/>}/>
        <Route path="/Header"  element={<Header/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/URegistration" element={<URegistration/>}/>
        <Route path="/ManageProfile" element={<ManageProfile/>}/>
        <Route path="/Shop" element={<Shop/>}/>
      </Routes>
      </ConstexProvider>
      
    </div>
  )
}
