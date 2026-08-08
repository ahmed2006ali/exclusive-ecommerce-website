import { useEffect, useState } from "react";
import { getCategories } from "../../services/categorydata";
import { NavLink } from "react-router-dom";



export default function Categories(){

    const [categories, setCategories] = useState([])
    useEffect(()=>{
        getCategories().then((data)=>{
            setCategories(data)
        })
    },[])

    return(
        <ul className="categories flex flex-col gap-4 mt-8 mr-4 border-r-[0.5px] border-r-black/30 h-[400px] overflow-y-auto">
            {categories.map((category)=>
            <NavLink key={category} to={`/category/${category}`} className="font-poppins leading-6 sm:text-[12px] md:text-sm lg:text-[16px]">
                {category}
            </NavLink>)}
        </ul>
    )
}