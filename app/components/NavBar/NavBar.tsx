"use client"
import { NavBarProps } from "@/app/interfaces"
import Link from "next/link"
import Button from "../Button/Button"
import { usePathname } from "next/navigation"
import CustomDropdown from "../CustomDropdown/CustomDropdown"
import { useEffect, useState } from "react"
import Modal from "../Modal/Modal"

const NavBar = ({ image, items, options, btn_login, btn_signup }: NavBarProps) => {

    const [isMobile, setIsMobile] = useState<boolean>(false)
    const [showMenu, setShowMenu] = useState<boolean>(false)
    const [showModal, setShowModal] = useState(false)
    const [modalType, setModalType] = useState<"login" | "signup">("login")

    const pathname = usePathname()

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1024)
        }

        handleResize()

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const openModal = (type: "login" | "signup") => {
        setModalType(type)
        setShowModal(true)
    }

    return (
        <nav className="flex justify-between items-center
        fixed top-0 z-10 px-5 lg:px-20 2xl:px-62.5 w-full bg-[#FFFFFF33] py-5">
            <div className="shrink-0">
                <img src={image.source} alt={image.alternative} />
            </div>

            {
                !isMobile &&
                <>
                    <ul className="flex gap-4 2xl:gap-10">
                        {
                            items?.map((item, index) => {
                                return (
                                    <li key={index}>
                                        <Link
                                            className={`font-semibold text-[20px] text-white
                                            ${pathname === item.url && "border-b  border-primary-color"}`}
                                            href={item.url!}
                                        >
                                            {item.text}
                                        </Link>
                                    </li>
                                )
                            })
                        }
                    </ul>

                    <div className="flex items-center gap-2.5">
                        <CustomDropdown options={options} />
                        <button
                            className="font-semibold text-white text-[20px]"
                            onClick={() => openModal("login")}
                        >
                            {btn_login}
                        </button>
                        <Button onClick={() => openModal("signup")} content={btn_signup} />
                    </div>
                </>
            }

            {
                isMobile && (
                    <>
                        <button onClick={() => setShowMenu(!showMenu)}>
                            <img
                                src="/assets/images-svg/bars.svg"
                                alt="bars icon"
                                className="w-14"
                            />
                        </button>

                        {showMenu && (
                            <div className="flex-col absolute top-42.5 left-0 w-screen justify-center items-center py-4 bg-[#FFFFFF33]">
                                <ul className="flex flex-col justify-center items-center gap-10">
                                    {
                                        items?.map((item, index) => {
                                            return (
                                                <li key={index}>
                                                    <Link
                                                        className={`font-semibold text-[20px] text-white
                                                        ${pathname === item.url && "border-b  border-primary-color"}`}
                                                        href={item.url!}
                                                    >
                                                        {item.text}
                                                    </Link>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>

                                <div className="flex flex-col items-center gap-2.5 mt-5">
                                    <CustomDropdown options={options} />
                                    <button className="font-semibold text-white text-[20px]">
                                        {btn_login}
                                    </button>
                                    <Button onClick={() => openModal("signup")} content={btn_signup} />
                                </div>
                            </div>
                        )}
                    </>
                )
            }

            {showModal && (
                <Modal
                    title={modalType === "login" ? "Login" : "Create Account"}
                    type={modalType}
                    onClose={() => setShowModal(false)}
                />
            )}
        </nav>
    )
}

export default NavBar
