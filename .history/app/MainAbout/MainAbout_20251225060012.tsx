import SectionCommon from "../components/SectionCommon/SectionCommon"
import SectionCustomers from "../components/SectionCustomers/SectionCustomers"
import SectionFeatures from "../components/SectionFeatures/SectionFeatures"
import SectionSite from "../components/SectionSite/SectionSite"

const MainAbout = () => {
    return (
        <main>
            <SectionCommon image={{source:"/assets/images/about-section.jpg",alternative:"photo"}}
            info="WELCOME TO OUR SITE!" title="We Are The Center Of Lucca
            To Offer You The Best" description="We are right in the center of Lucca to offer you 
            the real city life! With years of experience in practically every tourism sector, with 
            us you can find complete packages at the lowest price, to travel and learn and have fun 
            all without worries and without stress. What are you waiting for, book a bright evening, a 
            trip to beautiful Tuscany or a personal tour for you!" />
            <SectionFeatures/>
            <SectionCustomers className="about"/>
        </main>
    )
}

export default MainAbout