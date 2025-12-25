import { NumberSectionProps } from "@/app/interfaces"

const NumberSection = ({count,description}:NumberSectionProps) => {
    return (
        <div className="w-18.5">
            <p className="font-bold text-2xl lg:text-[32px] text-primary-color mb-1.5">{count}+</p>
            <p className="text-text-primary">{description}</p>
        </div>
    )
}

export default NumberSection
