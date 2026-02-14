"use client"
import { CardsDestinations } from "@/app/data"
import ContainerFlex from "../ContainerFlex/ContainerFlex"
import CardHome from "../CardHome/CardHome"
import ArrowsTitle from "../ArrowsTitle/ArrowsTitle"
import Slider from "../Slider/Slider"
import { useState } from "react"

const SectionDestination = () => {
    const [controls, setControls] = useState<{
        next: () => void
        prev: () => void
        canPrev: boolean
        canNext: boolean
        } | null>(null)

    return (
        <section className="px-5 lg:px-20 2xl:px-62.5 pt-7 lg:pt-30.75 pb-9 lg:pb-30">
            <ArrowsTitle title="Explore Our Popular Destinantions "
            onPrev={() => controls?.prev()}
            onNext={() => controls?.next()}
            disablePrev={!controls?.canPrev}
            disableNext={!controls?.canNext}/>
            <Slider onReady={setControls}>
                <ContainerFlex className="destination">
                {
                    CardsDestinations?.map((destination,index)=>{
                        return <CardHome key={index} image={destination.image} 
                        title={destination.title} price={destination.price}
                        day={destination.day} time={destination.time}
                        description={destination.description} show={true}/>
                    })
                }
                </ContainerFlex>
            </Slider>
        </section>
    )
}

export default SectionDestination