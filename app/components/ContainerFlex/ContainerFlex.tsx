
const ContainerFlex = ({className,children}:{className?:string,children:React.ReactNode}) => {
    return (
        <div className={`${className=="numbers"&&"gap-3 items-center justify-center flex-col md:flex-row lg:gap-12.5 lg:justify-start"}
            ${className=="features"&&"justify-center items-center lg:items-stretch lg:justify-between"}
            ${className=="customer"?"gap-5 flex-row":"gap-8.25"}
            ${className=="destination"&&"flex-row"}
            flex
            ${className=="footer" ? "py-8.25 flex-col lg:flex-row justify-between border-y border-white":
            "flex-col lg:flex-row flex-nowrap"}
            `}>
            {children}
        </div>
    )
}

export default ContainerFlex