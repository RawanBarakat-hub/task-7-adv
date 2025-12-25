import { CardProps } from "@/app/interfaces"
import CardInfo from "../CardInfo/CardInfo"

const CardHome = ({className,image,title,price,day,time,description,show=false}:CardProps) => {
    return (
        <div className={`w-full lg:w-[calc(25%-33px)] shrink-0`}>
            <div>
                <img src={image.source} alt={image.alternative} className="w-full"/>
            </div>
            <h3 className={`${className=="transportation"?"mt-5":"mt-4"}
            text-text-primary font-bold text-[20px] lg:text-2xl`}>{title}</h3>
            {
                show && <>
                    <p className="my-3 text-[18px] font-semibold text-text-primary">from <span className="font-extrabold
                    text-primary-color text-2xl">
                        {price}</span></p>
                    <div className="flex justify-between gap-2 mb-3">
                        <CardInfo className="card" image={{source:"/assets/images-svg/calendar.svg",alternative:"calendar photo"}}
                        info={day}/>
                        <CardInfo className="card" image={{source:"/assets/images-svg/persons.svg",alternative:"persons photp"}}
                        info={time}/>
                    </div>
                </>
            }
            <p className="text-[18px] leading-6.5 text-text-primary">{description}</p>
        </div>
    )
}

export default CardHome