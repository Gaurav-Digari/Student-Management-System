import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router";
export default function UpdateStudent({ Display })
{
    const {id}=useParams()
    const url = `${import.meta.env.VITE_API_URL}/students/${id}`;
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [course,setCourse]=useState('')

    const getStudentData=async()=>
    {
       
        let response=await fetch(url);
        response=await response.json();
        setName(response.name)
        setEmail(response.email)
        setCourse(response.course)

    }

    useEffect(()=>
    {
        getStudentData()
    },[])


    const Update = async () => {
    let response = await fetch(url, {
        method: "PUT",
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
            <h1 className="input-heading">Edit Student</h1>
            <div className="inp-div">

            <label className="inp-label">Student Name</label>
            <input className="inp-field" value={name} onChange={(event)=>setName(event.target.value)} type="text" placeholder="Enter Student Name"/>

            <label className="inp-label">Email </label>
            <input className="inp-field" value={email} onChange={(event)=>setEmail(event.target.value)} type="email" placeholder="Enter Student Email"/>

            <label className="inp-label">Course</label>
            <input className="inp-field" value={course} onChange={(event)=>setCourse(event.target.value)} type="text" placeholder="Enter Student Course"/>

            <button className="btn4"  onClick={()=>Update()}>Update Student</button>
            <button className="btn5" onClick={()=>navigate("/students")}>Cancel</button>
            </div>
            
        </div>
       
    )
}