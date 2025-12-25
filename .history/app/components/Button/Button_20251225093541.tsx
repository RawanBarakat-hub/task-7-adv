"use client"
import { ButtonProp } from "@/app/interfaces"

const Button = ({content,onClick}:ButtonProp) => {
    return (
        <button onClick={onClick} className="flex justify-center items-center
            rounded-[50px]  text-[#ffffff] bg-primary-color
            w-42 h-11.75">{content}</button>
    )
}

export default Button
