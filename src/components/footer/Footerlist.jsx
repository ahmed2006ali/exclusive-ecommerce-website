import { NavLink } from "react-router-dom"

export default function Footerlist({
    title,
    isnotLink = false,
    list
}){

    // const notLink =
    // const islink = 

    return(
        <ul>
            <li className="font-poppins text-white font-medium leading-7 text-[20px] mb-6">{title}</li>
            <div className="list flex flex-col gap-4 text-white ">
                {list.map((item)=>isnotLink ?  <li key={item.id}>{item.name}</li> : <NavLink 
    key={item.id} 
    to={item.link}
    className="font-poppins leading-6 text-white w-fit"
    >{item.name}</NavLink>

            )}
            </div>
        </ul>
    )
}