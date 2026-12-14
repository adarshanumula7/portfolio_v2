function DomainLevelSkillCard(prop) {
    return (
        <section className="container">
            <h3>{prop.domain}</h3>
            <p>{prop.description}</p>
            <div className="d-none">
                {prop.skills((skill) => <span className="badge text-bg-primary">{skill}</span>)}
            </div>
        </section>
    )
}

export default DomainLevelSkillCard;