"use client"
import { ModalProps } from "@/app/interfaces"
import TitleSection from "../TitleSection/TitleSection"
import Form from "../Form/Form"
import { inputsLogin, inputsSignUp } from "@/app/data"

const Modal = ({title,type,onClose}:ModalProps) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div className="lg:w-122 bg-white py-10 px-[59] rounded-3xl">
                <div className={`${type=="login"?"mb-6":"mb-5"} flex justify-between items-center`}>
                    <TitleSection className="form" title={title}/>
                    <button onClick={onClose}><img src="/assets/images-svg/cancel.svg" alt="cancel icon" /></button>
                </div>
                <Form
                    className={type}
                    inputs={type === "login" ? inputsLogin : inputsSignUp}
                    submit={type === "login" ? "Sign In" : "Sign Up"}
                    description={
                        type === "login"
                                ? "Don't have an account?"
                                : "Already have an account?"
                        }
                        link={{
                            url: type === "login" ? "/signup" : "/login",
                            text: type === "login" ? "Sign Up" : "Log In",
                        }}
                    />
            </div>
        </div>    
    )
}

export default Modal