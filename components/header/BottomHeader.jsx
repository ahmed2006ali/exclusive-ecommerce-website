"use client"
import Navlist from "./Navlist";
import Searchbar from "./Serachbar";
import Icons from "./Icons";
import Container from "../ui/Container";
import { useEffect, useState } from "react";
import Accountmenupopup from "./Accountmenupopup";
import { useRef } from "react";
import { selectIsLoggedIn } from "../../src/features/auth/auth";
import { useSelector } from "react-redux";
import { FaBars } from "react-icons/fa6";
import Link from "next/link";

export default function BottomHeader(){
  const isLoggedIn = useSelector(selectIsLoggedIn)
    const [showmenu,setShowmenu]=useState(false)
    const menuRef = useRef(null)
  const iconRef = useRef(null)

  useEffect(()=>{
    if(!isLoggedIn){
      setShowmenu((prev)=>!prev)
    }
  },[isLoggedIn])
useEffect(() => {
  function handleClickOutside(e) {
    if (
      menuRef.current && !menuRef.current.contains(e.target) &&
      iconRef.current && !iconRef.current.contains(e.target)
    ) {
      setShowmenu(false)
    }
  }
  document.addEventListener("mousedown", handleClickOutside)
  return () => document.removeEventListener("mousedown", handleClickOutside)
}, [])

    return(
         <Container>
      <div className="bottom-header mt-5 flex justify-between items-center h-[38px]">
        <div className="links flex gap-[160px] items-center">
          <Link href="/" className="logo font-inter font-bold text-sm md:text-base lg:text-2xl">Exclusive</Link>
          <Navlist />
        </div>
        <div className="icons gap-[24px]  items-center hidden lg:flex">
          <Searchbar />
          <Icons clickmenu={() => setShowmenu(prev => !prev)} iconRef={iconRef} />
        </div>
        <div className="bars lg:hidden">
          <FaBars className="cursor-pointer"/>
        </div>
      </div>

      {/* الـ ref على الـ menu عشان يعرف لما تدوس برا */}
      {showmenu && (
        <div ref={menuRef}>
          <Accountmenupopup />
        </div>
      )}
    </Container>
    )
}