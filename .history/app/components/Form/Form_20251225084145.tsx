"use client";
import { useState } from "react";
import { FormProps } from "@/app/interfaces";
import Link from "next/link";
import { dates, serviceTypes, times } from "@/app/data";
import CustomDropdown from "../CustomDropdown/CustomDropdown";

const Form = ({ className, inputs, submit, description, link }: FormProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const getOptionsByType = (type) => {
    switch (type) {
        case "select-service":
        return serviceTypes;
        case "select-date":
        return dates;
        case "select-time":
        return times;
        default:
        return [];
    }
    };
    const getImageByType = (type) => {
        switch (type) {
            case "select-service":
            return {
                source: "/assets/images-svg/service.svg",
                alternative: "service icon",
            };
            case "select-date":
            return {
                source: "/assets/images-svg/calendar.svg",
                alternative: "calendar icon",
            };
            case "select-time":
            return {
                source: "/assets/images-svg/clock.svg",
                alternative: "clock icon",
            };
            default:
            return {
                source: "/assets/images-svg/arrow-select.svg",
                alternative: "arrow icon",
            };
        }
        };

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
        const isSelect =
            input.type === "select-service" ||
            input.type === "select-date" ||
            input.type === "select-time";
        return (
            <div key={index} className="mb-5 relative">
            <label className="text-text-primary font-semibold text-[18px] block mb-2">
                {input.label}
            </label>

            {/* 🔽 Custom Dropdown */}
            {isSelect ? (
                <CustomDropdown
                className="section"
                options={getOptionsByType(input.type)}
                image={{
                    source: "/assets/images-svg/arrow-select.svg",
                    alternative: "arrow icon",
                }}
                />
            ) : (
        <>
        <input
            className={`${
            className == "login" || className == "signup"
                ? "mb-2.5 border border-[#33333333]"
                : "border-0 mb-2 bg-white"
            } outline-0 py-3.5 px-6 rounded-lg w-full pr-12`}
            type={isPassword && showPassword ? "text" : input.type}
            placeholder={input.placeholder}
            required
                />
            {isPassword && (
                <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-[52px]"
                >
                <img
                    src={
                    showPassword
                        ? "/assets/images-svg/eye.svg"
                        : "/assets/images-svg/eye-x.svg"
                    }
                    className="w-6 h-6"
                    alt="eye"
                />
                </button>
            )}
            </>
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
                className="appearance-none w-4.5 h-4.5 border border-[#33333333] rounded-sm
                cursor-pointer
                checked:bg-primary-color
                checked:border-primary-color
                checked:before:content-['✓']
                checked:before:text-white
                checked:flex
                checked:items-center
                checked:justify-center"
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
