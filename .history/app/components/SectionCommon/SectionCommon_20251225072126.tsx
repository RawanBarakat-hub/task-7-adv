import { SectionCommonProps } from "@/app/interfaces"
import InfoSection from "../InfoSection/InfoSection"

const SectionCommon = ({className,image,info,title,description}:SectionCommonProps) => {
    return (
        <section className={`${className=="home"&&"pb-86.75"}
        px-5 lg:px-20 2xl:px-62.5 py-[141.5px] 
        flex flex-col-reverse lg:flex-row justify-between items-center gap-5`}>
            <div className={`${className=="home" && " relative p-12.5 rounded-full border w-fit border-black bg-white overflow-hidden"}`}
            style={
                className === "home"
                ? {
                    clipPath:
                        "polygon(50% 100%, 0% 45%, 0% 0%, 100% 0%, 100% 45%)",
                    }
                : undefined
            }>
                <div className={`${className=="home" &&  "absolute top-10 left-1/2 -translate-x-1/2 rounded-full w-100 bg-primary-color z-10"}`}>
                    <img src={image.source} alt={image.alternative} className="w-full" />
                </div>
            </div>
            <InfoSection info={info} title={title} description={description}/>
        </section>
    )
}

export default SectionCommon