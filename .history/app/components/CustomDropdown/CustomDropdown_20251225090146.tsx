/* "use client"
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
            className={`${className=="hero" ? "text-[#00000078] gap-5 ml-7.75" : "text-[#ffffff79] gap-2"} flex
            bg-transparent
            font-semibold
            text-[20px]
            outline-none
            cursor-pointer
            pr-0
            ${className=="form"&&"w-full bg-white rounded-lg py-3.5 px-6 text-text-primary"}`}
        >
            {selected?.option}
            <img src={image.source} alt={image.alternative} />
        </button>
        {open && (
            <ul className={`${className=="hero" ? "bg-white" :"bg-[#be0e0e4e]"} absolute top-full left-0 rounded-xl p-2 mt-2.5`}>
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
 */
/* "use client";
import { useState } from "react";

const CustomDropdown = ({
  className,
  options,
  image = {
    source: "/assets/images-svg/arrow-select.svg",
    alternative: "arrow icon",
  },
}) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(options?.[0]);

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`
          w-full
          flex items-center justify-between
          rounded-lg
          py-3.5 px-6
          bg-white
          border border-[#33333333]
          font-semibold
          text-[18px]
          outline-none
          cursor-pointer
          
        `}
      >
        <span
          className={
            selected?.value === "choose"
              ? "text-gray-400"
              : "text-text-primary"
          }
        >
          {selected?.option}
        </span>

        <img src={image.source} alt={image.alternative} />
      </button>

      {open && (
        <ul className="absolute z-20 w-full bg-white rounded-lg shadow-lg mt-2">
          {options?.map((opt, index) => (
            <li
              key={index}
              onClick={() => {
                setSelected(opt);
                setOpen(false);
              }}
              className="
                px-6 py-3
                text-[18px]
                cursor-pointer
                hover:bg-gray-100
              "
            >
              {opt.option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomDropdown;
 */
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
          ${isForm && "justify-between w-full bg-white rounded-lg py-3.5 px-6 text-text-primary border border-[#33333333]"}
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
            ${isHero ? "bg-white" : isForm ? "bg-white shadow-lg w-full" : "bg-[#be0e0e4e]"}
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
