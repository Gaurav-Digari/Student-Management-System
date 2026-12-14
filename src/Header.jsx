import { NavLink } from 'react-router'
import student from "./assets/education.png";
import './App.css'
export default function Header()
{
    return(
        <div className="head">
            
            <div className='im-he'>
                <img className='img' src={student} alt="Student Logo" />
                <h1 className='heading'>Student Manager</h1>
            </div>

            <div>
                <ul className='nav'>
                    <li className='link'><NavLink to='/'>Home</NavLink></li>
                    <li className='link'><NavLink to='/students'>Students</NavLink></li>
                    <li className='link'><NavLink to='/add-student'>Add Student</NavLink></li>

                </ul>
            </div>
           
            
        </div>
    )
}