// Specialheader.jsx
export default function Specialheader({ tag, title, children }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-[#DB4444] relative font-poppins font-semibold leading-5 pl-[30px] before:absolute before:bg-[#DB4444] before:content-[''] before:w-[20px] before:h-[40px] before:rounded-sm before:left-0 before:top-1/2 before:-translate-y-1/2">
        {tag}
      </p>
      <div className="flex items-center justify-between">
        <h1 className="text-[36px] font-inter font-semibold leading-12 tracking-[0.04em] text-black">
          {title}
        </h1>
        {children}
      </div>
    </div>
  )
}