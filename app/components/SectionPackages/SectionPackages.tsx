import { cardPackages } from "@/app/data"
import ContainerFlex from "../ContainerFlex/ContainerFlex"
import TitleSection from "../TitleSection/TitleSection"
import CardPackages from "../CardPackages/CardPackages"

const SectionPackages = () => {
    return (
        <section className="px-5 lg:px-20 2xl:px-62.5 pt-7 lg:pt-38.5 pb-8 lg:pb-30">
            <TitleSection className="package" title="The Most Popular Packages"/>
            <ContainerFlex>
                {
                    cardPackages?.map((cardPackage,index)=>{
                        return <CardPackages key={index} image={cardPackage.image}
                        title={cardPackage.title} price={cardPackage.price}
                        packages={cardPackage.packages} />
                    })
                }
            </ContainerFlex>
        </section>
    )
}

export default SectionPackages