import { Phone,Mail  } from 'lucide-react'
import Container from '../components/Container'
import Contactform from '../components/contact/ContactForm'

export default function Contact(){
    return(
        <Container>
        <div className="contact mt-[90px] flex gap-[40px]">
            <div className="info divide-y w-fit">
                <div className="info-box pb-[32px]">
                    <div className="title flex items-center gap-4  mb-6">
                        <div className="w-[56px] h-[56px] rounded-full bg-[#DB4444] flex items-center justify-center">
                            <Phone size={24} color="white" />
                        </div>
                        <h2 className="text-black font-poppins font-medium leading-6">Call To Us</h2>
                    </div>
                    <p className="text-black font-poppins text-[14px] leading-[21px]">We are available 24/7, 7 days a week.</p>
                    <a 
                    href="tel:+8801611112222" 
                    className="text-black font-poppins text-[14px] leading-[21px]">Phone: +8801611112222</a>
                </div>
                <div className="info-box pt-[32px]">
                    <div className="title flex items-center gap-4  mb-6">
                        <div className="w-[56px] h-[56px] rounded-full bg-[#DB4444] flex items-center justify-center">
                            <Mail size={24} color="white" />
                        </div>
                        <h2 className="text-black font-poppins font-medium leading-6">Write To US</h2>
                    </div>
                    <a href='mailto=customer@exclusive.com' className="text-black font-poppins text-[14px] leading-[21px] block">Emails: customer@exclusive.com</a>
                    <a href='mailto=support@exclusive.com' className="text-black    font-poppins text-[14px] leading-[21px] block">Emails: support@exclusive.com</a>
                </div>
            </div>
            <Contactform/>
        </div>
        </Container>
    )
}