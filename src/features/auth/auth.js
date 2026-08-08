import { createSlice } from "@reduxjs/toolkit";
import Validatepassword from "../../utils/validation";
import { redirect, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
// const navigate = useNavigate()
const savedUser = JSON.parse(localStorage.getItem("currentUser"))
const initialState ={
    user:savedUser||null,
    isLoggedIn:!!savedUser,
    
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        register(state,action){
            const {username,email,password} = action.payload
            if(!Validatepassword(password)){
                console.log('Password Must Be At least 8 Characters');
                return
            }
            
            const newUser ={id:Date.now(),username,email,password}
            // Get Users From Ls
            const users = JSON.parse(localStorage.getItem("users")||"[]")
            // Validate Email
            const emailExist = users.find((user)=>user.email === email)
            if(emailExist){
                console.log('Email Alradey Used');
                return
            }
            users.push(newUser) 
            localStorage.setItem("users",JSON.stringify(users))
            const user = {id:newUser.id,username,email}
            state.user=user
            localStorage.setItem("currentUser",JSON.stringify(user))

            // Automatic Login
            state.isLoggedIn=true
            redirect("/")
        },
        login(state,action){
            const {email,password}= action.payload
            const users = JSON.parse(localStorage.getItem("users")||"[]")
            const userExist = users.find((user)=>user.email === email && user.password === password)
            if(userExist){
                localStorage.setItem("currentUser",JSON.stringify(userExist))
                state.user={id:userExist.id,username:userExist.username,email:email}
                state.isLoggedIn=true
                toast.success("Login Successfully")
                setTimeout(()=>{
                    redirect("/")
                },1500)
            }else{
                toast.error("User isnot Exist")
            }
        },
        logout(state){
            state.user=null
            state.isLoggedIn=false
            localStorage.removeItem("currentUser")
        }

    }
})

export const {register,login,logout} = authSlice.actions
export const selectIsLoggedIn = (state)=>state.auth.isLoggedIn
export const selectLoggedUser = (state)=>state.auth.user

export default authSlice.reducer