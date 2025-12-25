import { TitleProps } from "@/app/interfaces"

const TitleSection = ({className,title}:TitleProps) => {
    return (
        <h2 className={`${className=="section"&&"text-center"}
            ${className=="form"?"font-bold":"font-extrabold"}
            ${className=="package"&&"mb-15"} text-2xl lg:text-[32px]
            text-text-primary leading-none`}>{title}</h2>
    )
}

export default TitleSection