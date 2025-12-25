import FormSection from "../FormSection/FormSection"

const SectionForm = () => {
    return (
        <section className="px-5 lg:px-20 2xl:px-62.5 py-9 lg:py-15 relative flex justify-center items-center
        lg:justify-start" 
        style={{backgroundImage:"url('/assets/images/bg-section.jpg')"}}>
            <FormSection/>
            <div className="hidden lg:block lg:w-[32%] absolute -bottom-8.75 right-5 lg:right-20 2xl:right-62.5">
                <img src="/assets/images/bike.png" alt="Bike photo" />
            </div>
        </section>
    )
}

export default SectionForm