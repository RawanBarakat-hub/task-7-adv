import SectionCommon from "../SectionCommon/SectionCommon"
import SectionCustomers from "../SectionCustomers/SectionCustomers"
import SectionDestination from "../SectionDestination/SectionDestination"
import SectionForm from "../SectionForm/SectionForm"
import SectionOffers from "../SectionOffers/SectionOffers"
import SectionPackages from "../SectionPackages/SectionPackages"
import SectionTransportation from "../SectionTransportation/SectionTransportation"
import SectionWebsite from "../SectionWebsite/SectionWebsite"

const MainHome = () => {
    return (
        <main>
            <SectionDestination/>
            <SectionCommon info="WELCOME TO OUR SITE!" title="We are the best company for your visit"
            describe('', () => {
              
            })
            
            <SectionOffers/>
            <SectionTransportation/>
            <SectionForm/>
            <SectionPackages/>
            <SectionCustomers/>
        </main>
    )
}

export default MainHome