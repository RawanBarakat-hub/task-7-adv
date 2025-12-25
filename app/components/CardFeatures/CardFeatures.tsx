import { CardFeaturesProps } from "@/app/interfaces"

const CardFeatures = ({image,description}:CardFeaturesProps) => {
    return (
        <div className="p-7.5 rounded-3xl bg-[#FFFFFF4D] w-[292.5px]">
            <div className="w-fit mx-auto mb-3.75">
                <img src={image.source} alt={image.alternative} />
            </div>
            <p className="text-center font-semibold text-[20px]">{description}</p>
        </div>
    )
}

export default CardFeatures