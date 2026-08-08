import Button from "../ui/Button";

export default function Contactform(){
    return(
        <div className="contact-form flex flex-col gap-[32px]">
            <div className="inputs flex gap-4">
                <input type="text" className="w-[235px] h-[50px] placeholder:opacity-50 focus:outline-none bg-[#F5F5F5] rounded-sm p-2" placeholder="Your Name"/>
                <input type="email" className="w-[235px] h-[50px] placeholder:opacity-50 focus:outline-none bg-[#F5F5F5] rounded-sm p-2" placeholder="Your Email"/>
                <input type="tel" className="w-[235px] h-[50px] placeholder:opacity-50 focus:outline-none bg-[#F5F5F5] rounded-sm p-2" placeholder="Your Phone"/>
            </div>
            <div className="message">
                <textarea placeholder="Your Message" className="resize-none w-[737px] h-[207px] bg-[#F5F5F5] rounded-sm p-2 placeholder:opacity-50 focus:outline-none" id=""></textarea>
            </div>
            <div className="flex justify-end">
                <Button text="Send Message" isBtn className="w-fit"/>
            </div>
        </div>
    )
}