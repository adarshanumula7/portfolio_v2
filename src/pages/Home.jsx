import Header from "../components/Header"
import Footer from "../components/Footer"

import AboutSection from "../components/AboutSection"

function Home() {
    const navs = [{
        sectionRef: "#about",
        sectionName: "about"
    }];

    return (
        <div className="d-flex flex-column min-vh-100">
            <Header navs={navs}/>

            <div className="flex-grow-1">
                <AboutSection id="About" />
            </div>
            
            <Footer />
        </div>
    )
}

export default Home;