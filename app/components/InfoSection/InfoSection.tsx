import { InfoSectionProps } from "@/app/interfaces"
import TitleSection from "../TitleSection/TitleSection"
import ContainerFlex from "../ContainerFlex/ContainerFlex"
import { numbersOfFeatures } from "@/app/data"
import NumberSection from "../NumberSection/NumberSection"

const InfoSection = ({info,title,description}:InfoSectionProps) => {
    return (
        <div className="lg:w-[50%] text-center lg:text-start">
            <p className="font-semibold uppercase text-text-primary mb-1.5">{info}</p>
            <TitleSection title={title}/>
            <p className="text-[18px] leading-8 text-text-primary my-8">{description}</p>
            <ContainerFlex className="numbers">
                {
                    numbersOfFeatures.map((item,index)=>{
                        return <NumberSection key={index} count={item.count} description={item.description}/>
                    })
                }
            </ContainerFlex>
        </div>
    )
}

export default InfoSection