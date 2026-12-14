import { Routes, Route } from "react-router";
import { useState, useEffect } from "react";
import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import Students from "./Student";
import AddStudent from "./addStudent";
import UpdateStudent from "./EditUser";

export default function App() {
  const [students, setStudents] = useState([]);
  

 const url = `${import.meta.env.VITE_API_URL}/students`;
  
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
          <Route path="/students" element={<Students students={students} setStudents={setStudents} Display={Display} />} />
          <Route path="/add-student" element={<AddStudent students={students} setStudents={setStudents} Display={Display} />} />  
          <Route path="/edit-student/:id" element={<UpdateStudent students={students} setStudents={setStudents} Display={Display} />} /> 
      </Routes>
      <Footer />
    </div>
  );
}
