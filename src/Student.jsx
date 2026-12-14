import { useNavigate} from "react-router";
import { Trash2, Pencil } from "lucide-react";
export default function Students({students ,  Display})
{
    const navigate=useNavigate()
    const DeleteStudent= async (id)=>
    {
        const url = `${import.meta.env.VITE_API_URL}/students`;
        let response= await fetch(url+"/"+id,{
            method:'delete'
        })
        if (response.ok)
        {

            await Display();
        }
    }
    return (
    <div className="studiv">
        <div className="stutop">
            <h1 className="shead">Student List</h1>
        <button className="btn3" onClick={()=>navigate('/add-student')}>Add Student</button>
        </div>
        
        <ul className="sul">
            <li className="sli column-heading">Name</li>
            <li className="sli column-heading">Course</li>
            <li className="sli column-heading">Actions</li>
        </ul>
        {
            students.map((item,index)=>
            (
                <ul key={item.id} className="dul">
                        <li className="sli">
                        <h3 className="hli">{item.name}</h3>
                        <p className="eli">{item.email}</p>
                        </li>
                        <li className="sli student-course">{item.course}</li>
                        <li className="sli btn2">
                            <button className="edit-btn"   onClick={() => navigate(`/edit-student/${item.id}`)}> <Pencil size={14}/> Edit</button>
                            <button onClick={()=>DeleteStudent((item.id))}> <Trash2 size={22} color="#DC2626" /></button>
                        </li>
                    </ul>
            ))
        }
        <h3 className="ht">Total Student {students.length}</h3>
        </div>
        )
}