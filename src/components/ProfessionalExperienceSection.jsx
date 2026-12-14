function ProfessionalExperienceSection (prop) {
    return (
        <section className="flex-col">
            <span className="text-primary bg-none">03 / CAREER HISTORY</span>            
            <h2>Professional Experience</h2>
            <p>{prop.desc}</p>
            {prop.experiences.map((card) => 
                <ExperienceCard 
                    isCurrentRole={card.isCurrentRole}
                    role={card.role}
                    headline={card.headline}
                    timeline={card.timeline}
                    desc={card.desc}
                    skills={card.skills}
                />
            )}
        </section>
    )
}

function ExperienceCard(prop) {
    return (
        <section className="flex-col">
            <div className="flex-row">
                {prop.isCurrentRole? <p>CURRENT ROLE</p>: <></>}
                <h3>{prop.role}</h3>
                <p>{prop.headline}</p>
                <p className="badge">{prop.timeline}</p>
            </div>

            <div className="container">
                {prop.desc}
            </div>

            <div className="d-flex">
                {prop.skills.map((skill) => <span className="badge text-bg-primary">{skill}</span>)}
            </div>
        </section>
    )
}

export default ProfessionalExperienceSection;