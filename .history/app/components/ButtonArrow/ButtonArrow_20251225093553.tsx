"use client"
import { ButtonProps } from "@/app/interfaces"

const ButtonArrow = ({image,onClick,disabled}:ButtonProps) => {
    return (
        <button disabled={disabled} onClick={onClick} 
        className={`${!disabled && "bg-primary-color"}
            flex justify-center items-center w-9 lg:w-12.5 h-9 lg:h-12.5 rounded-full bg-[#EFEFEF]
            cursor-pointer`}
        >
            <img src={disabled?image.source:image.source_alternative} alt={image.alternative} />
        </button>
    )
}

export default ButtonArrow