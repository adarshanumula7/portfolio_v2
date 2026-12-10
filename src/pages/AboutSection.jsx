import AboutDescriptionCard from "../components/AboutSection/AboutDescriptionCard";
import RoleCard from "../components/AboutSection/RoleCard";

function AboutSection({about, roles}) {
    return (
        <div className="d-flex row">
            <AboutDescriptionCard />
            {roles((role) => {
                return (<RoleCard />)
            })}
        </div> 
        
    )
}

export default AboutSection;