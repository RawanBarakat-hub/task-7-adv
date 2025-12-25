import OfferSection from "../OfferSection/OfferSection"

const SectionOffers = () => {
    return (
        <section style={{backgroundImage:"url('/assets/images/bg-section.jpg')"}} 
        className="px-5 lg:px-20 2xl:px-62.5 py-9 lg:py-15 flex justify-center items-center lg:items-start lg:justify-between relative
        flex-col xl:flex-row">
            <OfferSection title="Get Special Offers for Organizations"
            description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s." />
            <div className="hidden lg:block w-fit absolute bottom-0 right-5 lg:right-20 2xl:right-62.5">
                <img src="/assets/images/girloffer.png" alt="girl photo" className="max-w-full"/>
            </div>
        </section>
    )
}

export default SectionOffers