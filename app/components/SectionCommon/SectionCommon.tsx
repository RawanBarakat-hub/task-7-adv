import { SectionCommonProps } from "@/app/interfaces"
import InfoSection from "../InfoSection/InfoSection"

const SectionCommon = ({className,image,info,title,description}:SectionCommonProps) => {
    return (
        <section className={`${className=="home"&&"pb-28 lg:pb-86.75"}
        px-5 lg:px-20 2xl:px-62.5 py-9 lg:py-[141.5px] 
        flex flex-col-reverse lg:flex-row justify-between items-center gap-5`}>
            <div className="w-fit">
                <img src={image.source} alt={image.alternative} className="max-w-full" />
            </div>
            <InfoSection info={info} title={title} description={description}/>
        </section>
    )
}

export default SectionCommon