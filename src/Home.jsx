import student from "./assets/education.png";

export default function Home()
{
  return(
    <div className="hdiv">
      <img style={{height:'100px'}} className='img' src={student} alt="Student Logo" />
      <h1>Student Management System</h1>
      <p className="hpara1">Add, view, update and manage student records.</p>
      <h1 className="hhead">2</h1>
      <p className="hpara2" >Total Students</p>
      <button className="btn">View Students</button>
      
    </div>
  )
  
}