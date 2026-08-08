import { User, ShoppingBag, XCircle, Star, LogOut } from 'lucide-react'
import { useDispatch } from 'react-redux'
// import { logout } from "../features/auth/auth"
import { logout } from '../../features/auth/auth'
import toast from 'react-hot-toast'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Accountmenupopup(){
    const dispatch = useDispatch()
    const navigate = useNavigate()
    function handleLogout(){
        dispatch(logout())
        toast.success("logged out Successfull")
        navigate('/')
    }
    return(
        <ul className="bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-xl shadow-xl p-4  flex flex-col gap-[13px] absolute right-[44px] z-10">
            
            <li className='flex items-center gap-4 cursor-pointer'>
            <User color='white'/>
                <p className='text-white font-popins text-[14px] leading-[21px] text-black'>Manage My Account</p>
            </li>
            <NavLink to="/orders" className='flex items-center gap-4 cursor-pointer'>
                <ShoppingBag color='white'/>
                <p className='text-white font-popins text-[14px] leading-[21px] text-black'>My Orders</p>
            </NavLink>
            <li className='flex items-center gap-4 cursor-pointer'>
                <XCircle color='white'/>
                <p className='text-white font-popins text-[14px] leading-[21px] text-black'>My Cancelations</p>
            </li>
            <li className='flex items-center gap-4 cursor-pointer'>
                <Star color='white'/>
                <p className='text-white font-popins text-[14px] leading-[21px] text-black'>My Reviews</p>
            </li>
            <li className='flex items-center gap-4 cursor-pointer' onClick={handleLogout}>
                <LogOut color='white'/>
                <p className='text-white font-popins text-[14px] leading-[21px] text-black'>Logout</p>
            </li>
        </ul>
    )
}


