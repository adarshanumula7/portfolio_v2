import Header from "../components/Header"
import Footer from "../components/Footer"

import AboutSection from "../components/AboutSection"

function Home() {
    const navs = [{
        sectionRef: "#About",
        sectionName: "About"
    }];

    return (
        <>
            <Header className="container m-2" navs={navs}/>
            
            <AboutSection id="About" />

            <Footer />
        </>
    )
}

export default Home;