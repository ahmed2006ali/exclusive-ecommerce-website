import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsLoggedIn } from "../../features/auth/auth";


export default function Navlist(){

    const isLoggedIn = useSelector(selectIsLoggedIn)

    const signupbtn = !isLoggedIn ? {
            name:"sign Up",
            link:"/register"
        } :null

        const store = {
            name:"Store",
            link:"/products"
        }

    const navlists =[
        {
            name:"Home",
            link:"/"
        },
        {
            name:"Contact",
            link:"/contact"
        }
        ,
        {
            name:"about",
            link:"/about"
        }
        ,
        signupbtn || store
    ].filter(Boolean) 
    
    return(
        <ul className="nav  gap-12 hidden lg:flex ">
            {navlists.map((item)=><li key={item.name}>
                <NavLink to={item.link} className="cursor-pointer text-sm md:text-base lg:text-[16px] font-poppins">{item.name}</NavLink>
            </li>)}
        </ul>
    )
}