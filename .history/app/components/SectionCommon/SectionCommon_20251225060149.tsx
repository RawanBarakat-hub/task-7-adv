import { SectionCommonProps } from "@/app/interfaces"
import InfoSection from "../InfoSection/InfoSection"

const SectionCommon = ({image,info,title,description}:SectionCommonProps) => {
    return (
        <section className={``}>
            <div>
                <div className="w-fit">
                    <img src={image.source} alt={image.alternative} className="max-w-full" />
                </div>
            </div>
            <InfoSection info={info} title={title} description={description}/>
        </section>
    )
}

export default SectionCommon