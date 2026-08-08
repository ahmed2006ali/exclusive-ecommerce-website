import { useState } from "react";
import Button from "../ui/Button";

export default function Coupon(){
    const [code,setCode] =useState("")

    return(
        <div className="coupon flex gap-[18px]">
            <input 
            type="text" 
            placeholder="Coupon Code"
            value={code}
            onChange={(e)=>setCode(e.target.value)}
            className="rounded-sm border w-[300px] h-[56px] focus:outline-none border-black pl-6 placeholder:text-black placeholder:opacity-50 placeholder:font-poppins placeholder:leading-6"/>
            <Button text="Apply Coupon" isBtn className='h-[56px]'/>
        </div>
    )
}