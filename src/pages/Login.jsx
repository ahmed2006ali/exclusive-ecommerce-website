import { useDispatch, useSelector } from "react-redux"
import { login, selectIsLoggedIn } from "../features/auth/auth"
import { NavLink, redirect, useNavigate } from "react-router-dom"
import Button from "../components/ui/Button"
import { useEffect, useState } from "react"
import Inputcustom from "../components/signup/InputCustom"
import toast from "react-hot-toast"

export default function Login(){
    const isLoggedIn = useSelector(selectIsLoggedIn)

    const dispatch = useDispatch()
    const navigate = useNavigate()
   useEffect(()=>{
    if(isLoggedIn){
        toast.success("Login Successfully")
        navigate("/")
    }
},[isLoggedIn])

    const inputs = [
            {type:"email",placeholder:"Email or Phone Number",name:"email"},
            {type:"password",placeholder:"Password",name:"password"},
        ]
        
        const [formData,setFormData]=useState({
            email:"",
            password:""
        })
    
        function handleChange(e){
            setFormData(prev=>({
                ...prev,
                [e.target.name]:e.target.value
            }))
        }


        function handleSubmit(){
            dispatch(login(formData))
            
        }

    return(
<div className="flex min-h-[600px] mt-[60px]">
        
        {/* الصورة - من أقصى الشاشة لنص */}
        <div className="hidden md:block w-1/2">
            <img 
                src="signupimage.png" 
                alt="account" 
                className="w-full h-full object-cover"
            />
        </div>

        {/* الـ Form - في النص */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-8 mr-8">
            <div className="flex flex-col gap-[48px]">
                <div className="heading flex flex-col gap-6 text-left">
                    <h1 className="text-black text-[36px] font-medium leading-[30px] tracking-[0.04em]">Log in to Exclusive</h1>
                    <p className="text-black font-poppins leading-6">Enter your details below</p>
                </div>
                <div className="inputs">
                    {inputs.map((input,index)=><Inputcustom key={index} type={input.type} name={input.name} placeholder={input.placeholder} onChange={handleChange}/>)}
                </div>
            </div>
            <Button text="Login" className="mb-4" onClick={handleSubmit} isBtn={true}/>
            <div className="gotologin flex items-center gap-4">
                <p className="text-black font-poppins font-">Dont Have an Account?</p>
                <NavLink to="/register" className="mb-1 border-b border-black/50 opacity-70 text-black font-poppins font-medium leading-6">Register</NavLink>
            </div>
        </div>

    </div>
    )
}