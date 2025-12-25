import { OfferSectionProps } from "@/app/interfaces"
import TitleSection from "../TitleSection/TitleSection"
import Button from "../Button/Button"

const OfferSection = ({title,description}:OfferSectionProps) => {
    return (
        <div className="bg-[#FFFFFF4D] mr-4
        rounded-3xl p-7.5 max-w-110 xl:max-w-142.25 text-center flex flex-col justify-center items-center">
            <TitleSection title={title}/>
            <p className="text-[18px] leading-6.5 my-5 lg:my-8">{description}</p>
            <Button content="Contact Us"/>
        </div>
    )
}

export default OfferSection