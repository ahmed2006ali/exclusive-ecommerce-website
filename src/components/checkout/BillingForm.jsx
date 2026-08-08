import Billinginput from "./InputBiling"

export default function Billingform({setBillingData}){
    const inputs = [
        {label:"First Name",type:"text",required:true},
        {label:"Last Name",type:"text",required:false},
        {label:"Street Address",type:"text",required:true},
        {label:"Apartment, floor, etc. (optional)",type:"text",required:false},
        {label:"Town/City",type:"text",required:true},
        {label:"Phone",type:"tel",required:true},
        {label:"Email",type:"email",required:true},
    ]
    function handleChange(e){
        setBillingData(prevData=>({
            ...prevData,
            [e.target.name]:e.target.value
        }))
    }
    return(
        <div className="flex flex-col gap-[32px]">
            {inputs.map((input,index)=>(
                <Billinginput key={index} label={input.label} type={input.type} required={input.required} onChange={handleChange} />
            ))}
        </div>
    )
}