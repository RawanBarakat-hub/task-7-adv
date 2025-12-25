import { SectionCommonProps } from "@/app/interfaces"

const SectionCommon = ({image,info,title,description}:SectionCommonProps) => {
    return (
        <section>
            <div>
                <div>
                    <img src={image.source} alt={image.alternative} />
                </div>
            </div>
            
        </section>
    )
}

export default SectionCommon