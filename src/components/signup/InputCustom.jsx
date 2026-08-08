export default function Inputcustom({
    type,
    placeholder,
    name,
    onChange
}){

    return(
        <input 
        required
        type={type}
        name={name}
        onChange={onChange}
        placeholder={placeholder} 
        className="w-full mb-10 pb-2 placeholder:leading-6 placeholder:font-poppins placeholder:text-black placeholder:opacity-40 focus:outline-none border-b border-b-black/50"
        />
    )
}