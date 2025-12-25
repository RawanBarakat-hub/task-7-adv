/* "use client"
import { FormProps } from "@/app/interfaces"
import Link from "next/link"

const Form = ({className,inputs,submit,description,link}:FormProps) => {
    return (
        <form className={`grid ${(className=="login" || className=="signup" )?"grid-cols-1":"grid-cols-1 md:grid-cols-2 gap-7.5"}`}>
            {
                inputs?.map((input,index)=>{
                    return <div key={index} className="mb-5">
                        <label className={`text-text-primary font-semibold text-[18px] block`}>{input.label}</label>
                        <input className={`${(className=="login" || className=="signin")?"mb-2.5 border border-[#33333333]":"border-0 mb-2 bg-white"} outline-0 py-3.5 px-6 rounded-lg w-full`} 
                        type={input.type} placeholder={input.placeholder} required /> </div>})}
                        {
                            className=="login" && <p className="text-[14px] text-[#33333399] text-right mb-6" 
                            >Forgot your password?</p>
                        }
                        {
                            className=="signup" && 
                            <div className="mb-5 flex justify-start items-center gap-2.5">
                                <input type="checkbox" id="check" className="appearance-none w-4.5 h-4.5 border border-[#33333333]
                                rounded-sm" />
                                <label htmlFor="check" className="text-[14px] text-[#33333399]">I agree with <span className="text-primary-color">
                                    Terms </span> 
                                and <span className="text-primary-color">Privacy</span></label>
                            </div>
                        }
                        <input type="submit" value={submit} className={`${className === "section" && "md:col-span-2 mx-auto w-53"}
                        rounded-[50px] flex justify-center items-center font-semibold
                        text-[20px] text-white bg-primary-color py-2.5`}/>
                        {
                            (className=="login" || className=="signup") && 
                            <> 
                                <span className="my-1.5 text-text-primary text-center">or</span>
                                <a href="#" style={{backgroundImage:'url("/assets/images-svg/google.svg")'}} className="rounded-[50px] border border-[#33333333] font-semibold text-[18px] py-2.5 mb-5
                                bg-no-repeat bg-position-[24px_10px] flex justify-center items-center">
                                Sign In with Google</a>
                            </>
                        }
                        {(className === "login" || className === "signup") && description && (
                            <p className="text-text-primary text-center">
                                {description}
                                {link && link.url && link.text && (
                                <>
                                    {" "}
                                    <Link href={link.url} className="text-primary-color">
                                    {link.text}
                                    </Link>
                                </>
                                )}
                            </p>
                            )}
        </form>
    )
}

export default Form */
"use client";

import { useState } from "react";
import { FormProps } from "@/app/interfaces";
import Link from "next/link";

const Form = ({ className, inputs, submit, description, link }: FormProps) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <form
        className={`grid ${
            className == "login" || className == "signup"
            ? "grid-cols-1"
            : "grid-cols-1 md:grid-cols-2 gap-7.5"
        }`}
        >
        {inputs?.map((input, index) => {
            const isPassword = input.type === "password";

            return (
            <div key={index} className="mb-5 relative">
                <label className="text-text-primary font-semibold text-[18px] block">
                {input.label}
                </label>

                <input
                className={`${
                    className == "login" || className == "signin"
                    ? "mb-2.5 border border-[#33333333]"
                    : "border-0 mb-2 bg-white"
                } outline-0 py-3.5 px-6 rounded-lg w-full pr-12`}
                type={isPassword && showPassword ? "text" : input.type}
                placeholder={input.placeholder}
                required
                />

                {/* زر إظهار / إخفاء الباسورد */}
                {isPassword && (
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-[52px] text-gray-500"
                >
                    {showPassword ? "🙈" : "👁️"}
                </button>
                )}
            </div>
            );
        })}

        {className == "login" && (
            <p className="text-[14px] text-[#33333399] text-right mb-6">
            Forgot your password?
            </p>
        )}

        {className == "signup" && (
            <div className="mb-5 flex justify-start items-center gap-2.5">
            <input
                type="checkbox"
                id="check"
                className="appearance-none w-4.5 h-4.5 border border-[#33333333] rounded-sm"
            />
            <label htmlFor="check" className="text-[14px] text-[#33333399]">
                I agree with{" "}
                <span className="text-primary-color">Terms</span> and{" "}
                <span className="text-primary-color">Privacy</span>
            </label>
            </div>
        )}

        <input
            type="submit"
            value={submit}
            className={`${className === "section" && "md:col-span-2 mx-auto w-53"}
            rounded-[50px] font-semibold text-[20px] text-white bg-primary-color py-2.5`}
        />

        {(className == "login" || className == "signup") && (
            <>
            <span className="my-1.5 text-text-primary text-center">or</span>
            <a
                href="#"
                style={{ backgroundImage: 'url("/assets/images-svg/google.svg")' }}
                className="rounded-[50px] border border-[#33333333] font-semibold text-[18px] py-2.5 mb-5
                bg-no-repeat bg-[length:20px] bg-position-[24px_10px] flex justify-center items-center"
            >
                Sign In with Google
            </a>
            </>
        )}

        {(className === "login" || className === "signup") &&
            description && (
            <p className="text-text-primary text-center">
                {description}
                {link && link.url && link.text && (
                <>
                    {" "}
                    <Link href={link.url} className="text-primary-color">
                    {link.text}
                    </Link>
                </>
                )}
            </p>
            )}
        </form>
    );
    };

export default Form;
