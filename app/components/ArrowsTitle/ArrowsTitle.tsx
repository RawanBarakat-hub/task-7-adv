import { ArrowsTitleProps } from "@/app/interfaces"
import TitleSection from "../TitleSection/TitleSection"
import ButtonArrow from "../ButtonArrow/ButtonArrow"

const ArrowsTitle = ({title,onPrev,onNext,disablePrev,disableNext}:ArrowsTitleProps) => {
    return (
        <div className="flex justify-between items-center gap-9 mb-7 lg:mb-15">
            <TitleSection title={title}/>
                <div className="flex gap-5">
                    <ButtonArrow onClick={onPrev} disabled={disablePrev}
                    image={{source:"/assets/images-svg/arrow-left.svg",
                    source_alternative:"/assets/images-svg/arrow-left-active.svg",
                        alternative:"arrow icon"}}/>
                    <ButtonArrow onClick={onNext} disabled={disableNext} 
                    image={{source:"/assets/images-svg/arrow-right.svg",
                        source_alternative:"/assets/images-svg/arrow-right-active.svg",
                        alternative:"arrow icon"}}/>
                </div>
        </div>
    )
}

export default ArrowsTitle