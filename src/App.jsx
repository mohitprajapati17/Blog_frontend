import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup';
import Post from './components/Post';
import CreatePost from './components/createPost';

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element ={<Home/>}/>,
          <Route path ="/login"  element ={<Login/>}/>,
          <Route path="/signup" element ={<Signup/>}/>,
          <Route path="/posts" element ={<Post/>}/>,
          <Route path="/create" element={<CreatePost/>}/>

        </Routes>
      </Router>
     
    </>
  )
}

export default App
