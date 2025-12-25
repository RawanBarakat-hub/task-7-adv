import { features } from "@/app/data"
import CardFeatures from "../CardFeatures/CardFeatures"
import ContainerFlex from "../ContainerFlex/ContainerFlex"

const SectionFeatures = () => {
    return (
        <section className="px-5 lg:px-20 2xl:px-62.5 py-9 lg:py-20.75" style={{backgroundImage:"url('/assets/images/bg-section.jpg')"}}>
            <ContainerFlex className="features">
                {
                    features.map((feature,index)=>{
                        return <CardFeatures key={index} image={feature.image} description={feature.description}/>
                    })
                }
            </ContainerFlex>
        </section>
    )
}

export default SectionFeatures