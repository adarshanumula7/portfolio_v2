import { about } from "../data/profile"
import roleIcon from "../assets/icons/role_sde.png"

function AboutSection({ id }) {
    return (
        <section id={id} className="d-flex row">
            <AboutDescriptionCard heading={about.heading} desc={about.desc}/>
            {about.roles.map((role) => {
                return (<RoleCard key={role.name} imgSrc={roleIcon} roleName={role.name} desc={role.desc}/>)
            })}
        </section> 
        
    )
}

export default AboutSection;

function AboutDescriptionCard({heading, desc}) {
    return (
        <div className="container ms-1 me-1 p -1">
            <h2>{heading}</h2>
            <br />
            <p>{desc}</p>
        </div>
    )
}

function RoleCard(prop) {
    return (
        <div id="role" className="d-flex row-1">
            <img src={prop.imgSrc} alt="" />
            <div>
                <h3>{prop.roleName}</h3>
                <p>{prop.desc}</p>
            </div>
        </div>
    )

}