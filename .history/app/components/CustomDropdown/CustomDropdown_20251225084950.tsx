"use client"
import { SelectProps } from "@/app/interfaces"
import { useState } from "react"
const CustomDropdown = ({ className,options,image={source:"/assets/images-svg/arrow-select.svg",
    alternative:"arrow icon"
} }: SelectProps) => {
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState(options?.[0])
    return (
        <div className="relative inline-flex">
        <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`${className=="hero" ? "text-[#00000078] gap-5 ml-7.75" : "text-[#ffffff79] gap-2"} inline-flex
            bg-transparent
            font-semibold
            text-[20px]
            outline-none
            cursor-pointer
            pr-0
            ${className=="form"&&"w-full bg-white rounded-lg py-3.5 px-6 text-[image={getImageByType(input.type)}]"}`}
        >
            {selected?.option}
            <img src={image.source} alt={image.alternative} />
        </button>
        {open && (
            <ul className={`${className=="hero" ? "bg-white" :"bg-[#ffffff4e]"} absolute top-full left-0 rounded-xl p-2 mt-2.5`}>
            {options?.map((opt, index) => (
                <li
                key={index}
                onClick={() => {
                    setSelected(opt)
                    setOpen(false)
                }}
                className={`${className=="hero"?"text-black hover:text-primary-color":"text-[#ffffff79] hover:text-white"} font-semibold
                    text-[20px]
                    cursor-pointer
                    border-b border-primary-color
                    mb-1.5
                    `}
                >
                {opt.option}
                </li>
            ))}
            </ul>
        )}
        </div>
    )
}

export default CustomDropdown
