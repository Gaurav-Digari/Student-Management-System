import { NavLink, Routes ,Route } from "react-router";
import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import Students from "./Student";

export default function App()
{
  return(
    <div>
      <Header/>
      <Routes>
       <Route>
        <Route path="/" element={<Home/>} />
        <Route path="/students" element={<Students/>} />
       </Route>
      </Routes>
      <Footer/>
    </div>
  )
  
}