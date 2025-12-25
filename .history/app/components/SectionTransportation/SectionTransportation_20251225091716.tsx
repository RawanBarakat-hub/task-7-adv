import { transportations } from "@/app/data"
import ContainerFlex from "../ContainerFlex/ContainerFlex"
import CardHome from "../CardHome/CardHome"

const SectionTransportation = () => {
    return (
        <section className="px-5 lg:px-20 2xl:px-62.5 pt-6 lg:pt-30 pb-7 lg:pb-22.25">
            <ContainerFlex>
                {
                transportations.map((transportation,index)=>{
                    return <CardHome key={index} image={transportation.image}
                    title={transportation.title} description={transportation.desription}/>
                })
            }
            </ContainerFlex>
        </section>
    )
}

export default SectionTransportation