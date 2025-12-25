"use client"
import { FooterLinksProps } from "@/app/interfaces"
import Link from "next/link"

const FooterLinks = ({ title, items }: FooterLinksProps) => {
    const isSocial = title === "Social Media"
    return (
        <div>
        <h3 className={`${isSocial && "lg:text-center"} font-extrabold text-[20px] text-white mb-5`}>
            {title}
        </h3>
        <ul className={`${isSocial && "flex gap-5 items-center"}`}>
        {items?.map((item, index) => (
            <li key={index} className="mb-2.5">
            {item.image && item.link?.text && item.link?.url && (
                <Link
                href={item.link.url}
                className="flex items-center gap-2.5 font-semibold text-[18px] text-white"
                >
                <img
                    src={item.image.source}
                    alt={item.image.alternative}
                />
                {item.link.text}
                </Link>
            )}
            {item.image && !item.link?.text && item.link?.url && (
                <Link href={item.link.url} className="w-12.5 h-12.5 rounded-full flex items-center 
                justify-center bg-primary-color">
                <img
                    src={item.image.source}
                    alt={item.image.alternative}
                    className="w-8"
                />
                </Link>
            )}
            {!item.image && item.link?.text && item.link?.url && (
                <Link
                href={item.link.url}
                className="font-semibold text-[18px] text-white"
                >
                {item.link.text}
                </Link>
            )}
            </li>
        ))}
        </ul>
        </div>
    )
}

export default FooterLinks
