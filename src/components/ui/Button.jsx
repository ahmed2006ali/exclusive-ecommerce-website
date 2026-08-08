import { NavLink } from "react-router-dom";

export default function Button({
    path,
    text,
    className,
    isBtn = false,
    onClick
}){

    const isButton = isBtn && <button 
    onClick={onClick} 
    className={`rounded-sm flex items-center justify-center cursor-pointer text-white bg-[#DB4444] px-12 py-4 font-poppins font-medium leading-6 ${className || ''}`}>{text}</button>
    const islink = !isBtn &&  <NavLink
            to={path}
            className={`rounded-sm text-white flex items-center justify-center bg-[#DB4444] px-12 py-4 font-poppins font-medium leading-6 ${className || ''}`}
            >
            {text}
        </NavLink>
    return(
       isBtn ? isButton : islink
    )
}