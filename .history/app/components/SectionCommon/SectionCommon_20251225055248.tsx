import { SectionCommonProps } from "@/app/interfaces"
import InfoSection from "../InfoSection/InfoSection"

const SectionCommon = ({image,info,title,description}:SectionCommonProps) => {
    return (
        <section>
            <div>
                <div>
                    <img src={image.source} alt={image.alternative} />
                </div>
            </div>
            <InfoSection info={info} title={title} description={desc}
        </section>
    )
}

export default SectionCommon