"use client"
import { HeroProps } from "@/app/interfaces"
import CardInfo from "../CardInfo/CardInfo"
import CustomDropdown from "../CustomDropdown/CustomDropdown"
import { hero_title, optionsHero } from "@/app/data"
import { useState } from "react"

const Hero = ({className,title,description,show}:HeroProps) => {
    const [active, setActive] = useState<"public" | "private">("public")
    return (
        <div className={`${className=="home"?"pt-63 lg:pt-74.75 h-fit 2xl:h-screen bg-[url('/assets/images/hero-home.jpg')]":
        "pt-60 lg:pt-97.5 h-screen bg-[url('/assets/images/hero-about.jpg')]"} bg-cover px-5 lg:px-20 2xl:px-62.5 flex flex-col items-center`}>
            <h1 className={`${className=="home"?" mb-4":"mb-6"} font-podcast text-white text-2xl lg:text-7xl`}>{title}</h1>
            <p className={`${className=="home"?"mb-3.5 lg:mb-15":"mb-6"} text-center text-white text-2xl font-bold leading-none`}>{description}</p>
            {
                show && <form className="pb-4">
                    <div className="bg-[#FFFFFF33] rounded-xl p-5">
                    <div className="flex">
                        <button onClick={() => setActive("public")} 
                        className={`${active=="public"&&"bg-white"}
                        p-4 rounded-tl-xl bg-[#FFFFFF66] cursor-pointer`}>
                            <CardInfo className={`${active=="public" ? "active hero-title" :"hero-title"}`} 
                            image={{source:active=="public"?"/assets/images-svg/earth-active.svg":
                                "/assets/images-svg/earth.svg",
                                alternative:"Earth icon"
                            }} info="Public Tours"/>
                        </button>
                        <button
                        onClick={() => setActive("private")}
                        className={`${active=="private"&&"bg-white"} cursor-pointer p-4 rounded-tr-xl bg-[#FFFFFF66]`}>
                            <CardInfo className={`${active=="private" ? "active hero-title":"hero-title"}`} 
                            image={{source:active=="private"?"/assets/images-svg/persons.svg":
                                "/assets/images-svg/persons-hero.svg",
                                alternative:"Person icon"
                            }} info="Private Tours"/>
                        </button>
                    </div>
                    <div className="flex flex-col 2xl:flex-row gap-3 bg-white rounded-xl rounded-tl-none p-7 items-start 2xl:items-center">
                        {
                            hero_title.map((title,index)=>{
                                return <div key={index} className={`${index>=2&&"2xl:border-l 2xl:border-[#33333347]"}
                                p-4 pr-[31.5px] border_card`}>
                                    <CardInfo className="hero-info" image={title.image} info={title.info}/>
                                    <CustomDropdown className="hero" options={optionsHero[index]} />
                                </div>
                                })
                        }
                        <input type="search" defaultValue="" className="w-20 h-20 bg-primary-color rounded-xl
                        bg-[url('/assets/images-svg/search.svg')] bg-no-repeat bg-center
                        block mx-auto shrink-0" />
                    </div>
                </div>
                </form>
            }
            {
                !show && <button className="text-white font-semibold text-[20px] border border-white px-3.5 py-6 rounded-[50px]">View our Tour Packages</button>
            }
        </div>
    )
}

export default Hero