"use client"
import { customers } from "@/app/data"
import ContainerFlex from "../ContainerFlex/ContainerFlex"
import CardCustomer from "../CardCustomer/CardCustomer"
import ArrowsTitle from "../ArrowsTitle/ArrowsTitle"
import { useState } from "react"
import Slider from "../Slider/Slider"

const SectionCustomers = ({className}:{className?:string}) => {
    /* const [controls, setControls] = useState<{
        next: () => void
        prev: () => void
    } | null>(null) */
    const [controls, setControls] = useState<{
  next: () => void
  prev: () => void
  canPrev: boolean
  canNext: boolean
} | null>(null)

    return (
        <section className={`${className=="about" && "pt-9 lg:pt-30.75"} px-5 lg:px-20 2xl:px-62.5 mb-40`}>
            <ArrowsTitle title="Happy Customers Says"
            onPrev={() => controls?.prev()}
            onNext={() => controls?.next()}
            disablePrev={!controls?.canPrev}
            disableNext={!controls?.canNext}/>
            <Slider onReady={setControls}>
                <ContainerFlex className="customer">
                    {
                        customers.map((customer,index)=>{
                            return <CardCustomer key={index} image={customer.image}
                            name={customer.name} description={customer.description}/>
                        })
                    }
                </ContainerFlex>
            </Slider> 
        </section>
    )
}

export default SectionCustomers