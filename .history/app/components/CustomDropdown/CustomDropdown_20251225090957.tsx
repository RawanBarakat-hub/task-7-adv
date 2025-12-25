"use client"
import { SelectProps } from "@/app/interfaces"
import { useState } from "react"

const CustomDropdown = ({
    className,
    options,
    image = {
        source: "/assets/images-svg/arrow-select.svg",
        alternative: "arrow icon",
    },
    }: SelectProps) => {
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState(options?.[0])
    const isForm = className === "form"
    const isHero = className === "hero"
    return (
        <div className={`relative ${isForm ? "w-full" : "inline-flex"}`}>
        <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`
            ${isHero ? "text-[#00000078] gap-5 ml-7.75" : "text-[#ffffff79] gap-2"}
            flex items-center
            ${isForm && "justify-between w-full font-normal text-[16px] bg-white rounded-lg py-3 px-6 text-text-primary"}
            bg-transparent
            font-semibold
            text-[20px]
            outline-none
            cursor-pointer
            pr-0
            `}
        >
            <span
            className={
                isForm && selected?.value === "choose"
                ? "text-gray-400"
                : ""
            }
            >
            {selected?.option}
            </span>
            <img src={image.source} alt={image.alternative} />
        </button>
        {open && (
            <ul
            className={`
                absolute top-full left-0 mt-2.5
                rounded-xl p-2
                z-20
                ${isHero ? "bg-white" : isForm ? "bg-white w-full" : "bg-[#0c03034e]"}
            `}
            >
            {options?.map((opt, index) => (
                <li
                key={index}
                onClick={() => {
                    setSelected(opt)
                    setOpen(false)
                }}
                className={`
                    font-semibold text-[20px]
                    cursor-pointer
                    mb-1.5
                    px-4 py-2
                    ${isHero
                    ? "text-black hover:text-primary-color"
                    : isForm
                    ? "text-text-primary hover:bg-gray-100"
                    : "text-[#ffffff79] hover:text-white"}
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
