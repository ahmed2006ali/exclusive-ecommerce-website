export default function Cartheading(){
    const headingList =['Product','Price','Quantity','Subtotal']
    
    return(
        <div className="heading">
            <ul className="">
                {headingList.map((item)=><p className="text-black font-poppins leading-6" key={item}>{item}</p>)}
            </ul>
        </div>
    )
}