"use client"
import { FooterProps } from "@/app/interfaces"
import ContainerFlex from "../ContainerFlex/ContainerFlex"
import FooterLinks from "../FooterLinks/FooterLinks"
import FooterCopys from "../FooterCopys/FooterCopys"

const Footer = ({image,footerItems,description}:FooterProps) => {
    return (
        <footer className="px-5 lg:px-20 2xl:px-62.5 py-10 bg-text-primary">
            <div className="w-fit mb-8.25">
                <img src={image.source} alt={image.alternative} />
            </div>
            <ContainerFlex className="footer">
                {
                    footerItems?.map((item,index)=>{
                        return <FooterLinks key={index} title={item.title} items={item.items}/>
                    })
                }
            </ContainerFlex>
            <FooterCopys paragraph={description}/>
        </footer>
    )
}

export default Footer