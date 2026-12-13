import { useNavigate } from "react-router";
import student from "./assets/education.png";

export default function Home({ students })
{
  const navigate =useNavigate()
  return(
    <div className="hdiv">
      <img style={{height:'100px'}} className='img' src={student} alt="Student Logo" />
      <h1>Student Management System</h1>
      <p className="hpara1">Add, view, update and manage student records.</p>
      <h1 className="hhead">{students.length}</h1>
      <p className="hpara2" >Total Students</p>
      <button className="btn" onClick={()=>navigate('/students')}>View Students</button>
      
    </div>
  )
  
}