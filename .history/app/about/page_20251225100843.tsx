"use client"
import Hero from "../components/Hero/Hero"
import MainAbout from "../components/MainAbout/MainAbout"

const About = () => {
    return (
        <div>
            <Hero title="Our team cares about your full relax"
            description="But I must explain to you how all this mistaken idea 
            of denouncing pleasure and praising pain was born and I will give you a
            complete account of the system, and expound the actual teachings of the great 
            explorer of the truth, the master-builder of human happiness." 
            show={false}/>
            <MainAbout/>
        </div>
    )
}

export default About