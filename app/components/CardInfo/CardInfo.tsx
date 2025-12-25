import { CardInfoProps } from "@/app/interfaces"

const CardInfo = ({ className = "", image, info }: CardInfoProps) => {
    const isHeroTitle = className.includes("hero-title")
    const isHeroInfo = className.includes("hero-info")
    const isCard = className.includes("card")
    const isActive = className.includes("active")
    const isPackage=className.includes("package")
    return (
        <div
        className={`
            flex items-center
            ${isCard && "gap-1.5"}
            ${isPackage && "gap-4"}
            ${isHeroInfo && "gap-1.75"}
            ${isHeroTitle && "gap-2.5"}
        `}
        >
        <img
            src={image.source}
            alt={image.alternative}
            className={`
            ${isActive ? "text-[var(--color-primary-color)]" : "text-white"}
            `}
        />
        <p
            className={`
            font-semibold
            ${isCard && "text-[16px] text-primary-color"}
            ${isHeroInfo && "text-[18px] text-text-primary mb-1.5"}
            ${isPackage && "text-[18px] text-text-primary"}
            ${
                isHeroTitle &&
                (isActive
                ? "text-[18px] text-[var(--color-primary-color)]"
                : "text-[18px] text-white")
            }
            `}
        >
            {info}
        </p>
        </div>
    )
}
export default CardInfo
