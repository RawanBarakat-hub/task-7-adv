"use client"
import { CardPackagesProps } from "@/app/interfaces"
import CardInfo from "../CardInfo/CardInfo"
import Link from "next/link"

const CardPackages = ({image,title,price,packages}:CardPackagesProps) => {
    return (
        <div className="lg:w-[25%] border border-[#EFEFEF] rounded-3xl shadow-[0_0_20px_0_rgba(0,0,0,0.1)]">
            <div className="">
                <img src={image.source} alt={image.alternative} className="w-full" />
            </div>
            <div className="p-6.25">
                <h3 className="font-extrabold text-[20px] text-text-primary">{title}</h3>
                <p className="font-bold text-5xl text-primary-color my-4
                relative before:absolute before:content-['€'] 
                before:text-[20px] before:text-text-primary before:-left-4
                after:absolute after:content-['/day'] after:text-[18px] after:text-text-primary
                after:bottom-0
                ">{price}</p>
                <ul>
                    {
                        packages?.map((item,index)=>{
                            return <li key={index} className="py-4"><CardInfo className="package" image={item.image} info={item.info} /></li>
                        })
                    }
                </ul>
                <Link href="/contact" className="font-semibold text-[20px] text-primary-color
                border border-primary-color rounded-[50px] py-3 flex justify-center items-center">Book Now</Link>
            </div>
        </div>
    )
}

export default CardPackages