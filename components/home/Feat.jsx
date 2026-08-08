export default function Feat({ icon, title, desc }) {
  return (
    <div className="feat flex flex-col items-center text-center gap-6 mt-[100px]">
      <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
        <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center">
          {icon}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-poppins font-semibold text-[20px]">{title}</h3>
        <p className="font-poppins text-[14px] leading-[21px]">{desc}</p>
      </div>
    </div>
  )
}