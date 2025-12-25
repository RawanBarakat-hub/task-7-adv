import { CardCustomerProps } from "@/app/interfaces"

const CardCustomer = ({image,name,description}:CardCustomerProps) => {
    return (
        <div className="w-full lg:w-[calc(50%-20px)] p-7.5 pb-17 border border-[#EFEFEF] rounded-3xl shrink-0">
            <div className="w-fit mx-auto">
                <img  src={image.source} alt={image.alternative}/>
            </div>
            <p className="text-center mt-3.75 mb-9.5 text-[18px] text-text-primary">{name}</p>
            <p className={`text-[18px] leading-7.5 text-text-primary
            relative
            before:absolute before:-top-7 before:-left-4.5`}>{description}</p>
        </div>
    )
}

export default CardCustomer