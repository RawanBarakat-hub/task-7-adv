import { info } from "console"
import SectionCommon from "../components/SectionCommon/SectionCommon"
import SectionCustomers from "../components/SectionCustomers/SectionCustomers"
import SectionFeatures from "../components/SectionFeatures/SectionFeatures"
import SectionSite from "../components/SectionSite/SectionSite"

const MainAbout = () => {
    return (
        <main>
            <SectionCommon image={{source:"/assets/images/about-section.jpg",alternative:"photo"}
            info}
            <SectionFeatures/>
            <SectionCustomers className="about"/>
        </main>
    )
}

export default MainAbout