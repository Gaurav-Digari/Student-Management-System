import { useState } from "react"
import { useNavigate } from "react-router";
export default function AddStudent({ Display })
{
    const url = `${import.meta.env.VITE_API_URL}/students`;
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [course,setCourse]=useState('')

    const Add = async () => {
    let response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, course })
    });

    if (response.ok) {
        await Display();
        navigate("/students");
    }
};
    const navigate=useNavigate()
    return(
        <div className="input-block">
            <h1 className="input-heading">Add Student</h1>
            <div className="inp-div">

            <label className="inp-label">Student Name</label>
            <input className="inp-field" onChange={(event)=>setName(event.target.value)} type="text" placeholder="Enter Student Name"/>

            <label className="inp-label">Email </label>
            <input className="inp-field" onChange={(event)=>setEmail(event.target.value)} type="email" placeholder="Enter Student Email"/>

            <label className="inp-label">Course</label>
            <input className="inp-field" onChange={(event)=>setCourse(event.target.value)} type="text" placeholder="Enter Student Course"/>

            <button className="btn4"  onClick={()=>Add()}>Add Student</button>
            <button className="btn5" onClick={() => navigate("/students")}>Cancel</button>
            </div>
            
        </div>
       
    )
}