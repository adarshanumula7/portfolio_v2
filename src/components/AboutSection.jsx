import { about } from "../data/profile"

const roleIcons = import.meta.glob(
    "../assets/icons/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

function AboutSection({ id }) {
    return (
        <section id={id} className="about-section py-5 ">
            <div className="section-container container rounded-4 shadow-sm">
                <div className="row g-4 align-items-stretch">
                    <div className="col-14 col-lg-7">
                        <AboutDescriptionCard 
                            heading={about.heading} 
                            desc={about.desc}
                            />
                    </div>

                    
                    <div className="col-10 col-lg-5 d-flex flex-column gap-3">
                        {about.roles.map((role) => {
                            const imageSrc = roleIcons[`../assets/icons/${role.imgSrc}`];
                            return <RoleCard 
                                        key={role.id ?? role.name}
                                        imgSrc={imageSrc}
                                        roleName={role.name}
                                        desc={role.desc}
                                    />
                            
                        })}
                    </div>
                    
                </div>
            </div>
            
            
        </section> 
        
    )
}

export default AboutSection;

function AboutDescriptionCard({heading, desc}) {
    return (
        <div className="about-description-card w-100 h-100 p-4 p-lg-5 rounded-4 shadow-sm">
            <h2 className="text-navy fw-bold mb-3">
                {heading}
            </h2>
            
            <p className="text-secondary mb-0 lh-lg">
                {desc}
            </p>
        </div>
    );
}

function RoleCard({imgSrc, roleName, desc}) {
    return (
        <div id="role" className="role-card w-100 p-4 rounded-4 shadow-sm">
            <div className="d-flex align-items-center gap-3">
                <div className="role-icon-wrapper flex-shrink-0">
                    <img 
                        src={imgSrc} 
                        alt="" 
                        className="role-icon" />
                </div>
                
                <div>
                    <h4 className="text-navy fw-semibold mb-2">
                        {roleName}
                    </h4>
                    <p className="text-secondary mb-0 lh-base">
                        {desc}
                    </p>
                </div>
            </div>
            
        </div>
    );

}