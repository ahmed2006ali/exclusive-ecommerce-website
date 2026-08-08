export default function Billinginput({label,type,required,onChange}){
    return(
        <div className="input glex flex-col gap-2">
            <label className="opacity-40 font-poppins leading-6">{label}</label>
            <input type={type} className="w-[470px] bg-[#F5F5F5] block h-[50px] rounded-sm focus:outline-none caret-[#DB4444]" required={required} onChange={onChange} />
        </div>
    )
}