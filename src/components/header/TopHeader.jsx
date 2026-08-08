import { NavLink } from "react-router-dom";

export default function Topheader(){
  return(
    <div className="top-header bg-black flex justify-center gap-2 items-center h-[48px]">
      <h1 className="text-white md:text-xs lg:text-sm text-[12px]  font-poppins leading-[21px]">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</h1>
      <NavLink to="products" className="font-poppins font-semi-bold leading-6 text-xs lg:text-sm text-white border-b border-white ">Shop Now</NavLink>
    </div>
  )
}