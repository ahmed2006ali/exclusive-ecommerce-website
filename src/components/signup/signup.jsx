import { useState } from "react"
import Inputcustom from "./InputCustom"

export default function Signup({onSubmit}){
    const inputs = [
        {type:"text",placeholder:"Name",name:"username"},
        {type:"email",placeholder:"Email or Phone Number",name:"email"},
        {type:"password",placeholder:"Password",name:"password"},
    ]
    
    const [formData,setFormData]=useState({
        username:"",
        email:"",
        password:""
    })

    function handleChange(e){
        setFormData(prev=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }


    return(
        <div className="flex flex-col gap-[48px]">
            <div className="heading flex flex-col gap-6 text-left">
                <h1 className="text-black text-[36px] font-medium leading-[30px] tracking-[0.04em]">Create an Account</h1>
                <p className="text-black font-poppins leading-6">Enter your details below</p>
            </div>
            <div className="inputs">
                {inputs.map((input,index)=><Inputcustom key={index} type={input.type} placeholder={input.placeholder} onChange={handleChange}/>)}
            </div>
        </div>
    )
}