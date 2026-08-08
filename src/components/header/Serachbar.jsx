import { FiSearch } from 'react-icons/fi'
export default function Searchbar(){
    return(
        <div className="search">
            <div className="bar flex gap-8.5">
                <input 
                type="text" 
                className="font-poppins font-semibold text-black text-[12px] focus:outline-0 " 
                placeholder="What are you looking for?"/>
                <FiSearch size={24} className='cursor-pointer'/>
            </div>
        </div>
    )
}