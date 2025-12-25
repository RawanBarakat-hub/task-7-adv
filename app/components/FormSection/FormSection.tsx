import { inputsSection } from "@/app/data"
import Form from "../Form/Form"
import TitleSection from "../TitleSection/TitleSection"

const FormSection = () => {
    return (
        <div className="w-185.75">
            <TitleSection title="Book Now Bike" className="section"/>
            <div className="mb-9 rounded-3xl px-7.5 py-8.5 bg-[#FFFFFF4D] mt-9">
                <Form className="section" inputs={inputsSection} submit="Book Now" />
            </div>
        </div>
    )
}

export default FormSection