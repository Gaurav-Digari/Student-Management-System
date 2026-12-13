import { NavLink, Routes ,Route } from "react-router";
import {useState } from "react"
import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import Students from "./Student";

export default function App()
{
  const [students,setStudents]=useState([])
  return(
    <div>
      <Header/>
      <Routes>
       <Route>
        <Route path="/" element={<Home students={students} />} />
        <Route path="/students" element={<Students students={students} setStudents={setStudents} />} />
       </Route>
      </Routes>
      <Footer/>
    </div>
  )
  
}