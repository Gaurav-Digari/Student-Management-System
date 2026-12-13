import { NavLink, Routes, Route } from "react-router";
import { useState, useEffect } from "react";
import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import Students from "./Student";
import AddStudent from "./addStudent";

export default function App() {
  const [students, setStudents] = useState([]);

  const url = "http://localhost:3000/students";
  
  const Display = async () => {
    let response = await fetch(url);
    response = await response.json();
    setStudents(response);
  };

  useEffect(() => {
    Display();
  },[]);
  return (
    <div>
      <Header />
      <Routes>
          <Route path="/" element={<Home students={students} />} />
          <Route path="/students" element={<Students students={students} setStudents={setStudents} />} />
          <Route path="/add-student" element={<AddStudent students={students} setStudents={setStudents} />} />  
      </Routes>
      <Footer />
    </div>
  );
}
