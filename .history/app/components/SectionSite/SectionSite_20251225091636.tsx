import InfoSection from "../InfoSection/InfoSection"

const SectionSite = () => {
    return (
        <section className="px-5 lg:px-20 2xl:px-62.5 py-10 lg:py-[141.5px] flex flex-col-reverse lg:flex-row justify-between items-center gap-5">
            <div className="w-fit">
                <img src="/assets/images/about-section.jpg" alt="photo" className="max-w-full" />
            </div>
            <InfoSection info="WELCOME TO OUR SITE!" title="We Are The Center Of Lucca
            To Offer You The Best" description="We are right in the center of Lucca to offer you 
            the real city life! With years of experience in practically every tourism sector, with 
            us you can find complete packages at the lowest price, to travel and learn and have fun 
            all without worries and without stress. What are you waiting for, book a bright evening, a 
            trip to beautiful Tuscany or a personal tour for you!"/>
        </section>
    )
}

export default SectionSite