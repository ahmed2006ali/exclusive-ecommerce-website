import { AiOutlineHeart } from 'react-icons/ai'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../features/cart/cart';
import { NavLink } from 'react-router-dom';
import { selectIsLoggedIn } from '../../features/auth/auth';
import { User } from 'lucide-react';
import { selectItemsCounter } from '../../features/wishlist/wishlist';

export default function Icons({
clickmenu,
iconRef
}){
    const counter = useSelector(selectCartCount)
    const isLoggedIn = useSelector(selectIsLoggedIn)
    const wishlistCounter = useSelector(selectItemsCounter)
    const whishlistIcon = <div className="relative whishlist">
        <NavLink to="whishlist"><AiOutlineHeart size={24} className='cursor-pointer'/></NavLink>
        <span className={`absolute w-[16px] h-4 bg-[#DB4444] text-white flex justify-center rounded-full top-[-11px] right-[-9px] right-0 bg font-poppins leading-[18px] text-[12px] ${wishlistCounter===0 ? "hidden" : ""} `}>{wishlistCounter}</span>
    </div>
    const userIcon = <div className="account" onClick={clickmenu} ref={iconRef} >
                <User size={24} className='cursor-pointer'/>
            </div> 

    return(
        <div className="icons flex gap-4 items-center">
            {isLoggedIn && whishlistIcon}
            <div className="cart relative">
                <NavLink to="cart"><AiOutlineShoppingCart size={24} className='cursor-pointer'/></NavLink>
                <span className={`absolute w-[16px] h-4 bg-[#DB4444] text-white flex justify-center rounded-full top-[-11px] right-[-9px] right-0 bg font-poppins leading-[18px] text-[12px] ${counter===0 ? "hidden" : ""} `}>{counter}</span>
            </div>
            {isLoggedIn&&userIcon}
            
        </div>
    )
}