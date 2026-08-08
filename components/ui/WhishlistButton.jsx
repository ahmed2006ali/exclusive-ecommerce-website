
export default function Whishlistbutton({children,onClick}){
    return(
        <button   
        className="cursor-pointer px-[48px] py-[16px] text-black font-p  opins font-medium leading-6 rounded-sm border border-black/50"
        onClick={onClick}
        >
            {children}</button>
    )
}