import { SendHorizontal } from 'lucide-react'

export default function Logo(){
    return(
        <div className="logo_col">
            <div className="text mb-4">
                <h1 className="text-white mb-6 text-2xl leading-6 tracking-[0.03em] font-inter font-bold">Exclusive</h1>
                <p className="text-white mb-6 leading-7 font-poppins font-medium text-[20px]">Subscribe</p>
                <p className="text-white font-poppins leading-6">Get 10% off your first order</p>
            </div>
            <div className="Input-Field relative flex items-center w-fit">
                <input 
                type="email" 
                className="pl-4 py-3 text-white placeholder:opacity-40 placeholder:font-poppins placeholder:leading-6 rounded-sm border-[1.5px] focus:outline-none border-white" placeholder="Enter Your Email"/>
                <SendHorizontal 
                size={24} 
                color='white' 
                className='absolute cursor-pointer right-3.75' />
            </div>

        </div>
    )
}