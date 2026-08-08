import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
export default function Footericons(){

    return(
        <div className="icons">
            <h2 className="text-[20px] font-poppins font-medium leading-7 text-white mb-6">Download App</h2>
            <p className="text-white opacity-70 font-poppins font-medium leading-4.5 mb-2">Save $3 with App New User Only</p>
            <div className="images flex gap-2 pb-6 ">
                <div className="qr">
                    <img src="qrcode.svg" alt="Qr Code" className='w-20 h-20'/>
                </div>
                <div className="svg flex flex-col gap-1">
                    <img src="google.svg" alt="Google play Icon" className=''/>
                    <img src="apple.svg" alt="App Store Icon" className=''/>
                </div>
            </div>
            <div className="icons flex gap-6">
                <FaFacebookF size={24} color='white' className='cursor-pointer'/>
                <FaTwitter size={24} color='white' className='cursor-pointer'/>
                <FaInstagram size={24} color='white' className='cursor-pointer'/>
                <FaLinkedinIn size={24} color='white' className='cursor-pointer'/>
            </div>
        </div>
    )
}