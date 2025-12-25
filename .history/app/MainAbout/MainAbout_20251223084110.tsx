import SectionCustomers from "../components/SectionCustomers/SectionCustomers"
import SectionFeatures from "../components/SectionFeatures/SectionFeatures"
import SectionSite from "../components/SectionSite/SectionSite"

const MainAbout = () => {
    return (
        <main>
            <SectionSite/>
            <SectionFeatures/>
            <SectionCustomers className="about"/>
        </main>
    )
}

export default MainAbout