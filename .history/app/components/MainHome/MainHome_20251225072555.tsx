import SectionCommon from "../SectionCommon/SectionCommon"
import SectionCustomers from "../SectionCustomers/SectionCustomers"
import SectionDestination from "../SectionDestination/SectionDestination"
import SectionForm from "../SectionForm/SectionForm"
import SectionOffers from "../SectionOffers/SectionOffers"
import SectionPackages from "../SectionPackages/SectionPackages"
import SectionTransportation from "../SectionTransportation/SectionTransportation"

const MainHome = () => {
    return (
        <main>
            <SectionDestination/>
            <SectionCommon className="home" image={{source:"/assets/images/girl.jpg",alternative:"Girl photo"}} 
            info="WELCOME TO OUR SITE!" title="We are the best company for your visit"
            description="After decades of experience, and a whole life in Lucca, 
            we offer you the most complete tourism service in the city. In addition 
            to having bikes and rickshaws to have as much fun as you want, you have the 
            choice of tour guides with whom to tour and drivers for your every need! We 
            offer packages in the way that you get the most at the lowest price. Book with us 
            and we will always be available for you!"/>
            <SectionOffers/>
            <SectionTransportation/>
            <SectionForm/>
            <SectionPackages/>
            <SectionCustomers/>
        </main>
    )
}

export default MainHome