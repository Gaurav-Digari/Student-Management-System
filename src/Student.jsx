import { useEffect, useState } from "react"
import { Trash2 ,Pencil } from "lucide-react";
export default function Students({students , setStudents})
{
const url='http://localhost:3000/students'
const Display=async ()=>
{
    let response=await fetch(url)
    response= await response.json()
    setStudents(response)
}

useEffect(()=>
{
    Display()
},[])

    return (
    <div className="studiv">
        <h1 className="shead">Student List</h1>
        <ul className="sul">
            <li className="sli column-heading">Name</li>
            <li className="sli column-heading">Course</li>
            <li className="sli column-heading">Actions</li>
        </ul>
        {
            students.map((item,index)=>
            (
                <ul key={index} className="dul">
                        <li className="sli">
                        <h3 className="hli">{item.name}</h3>
                        <p className="eli">{item.email}</p>
                        </li>
                        <li className="sli student-course">{item.course}</li>
                        <li className="sli btn2">
                            <button className="edit-btn"> <Pencil size={14} /> Edit</button>
                            <button> <Trash2 size={22} color="#DC2626" /></button>
                        </li>
                    </ul>
            ))
        }
        <h3 className="ht">Total Student {students.length}</h3>
        </div>
        )
}