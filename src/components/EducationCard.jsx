function EducationCard(prop) {
    return (
        <div className="flex-col">
            <div className="flex-row align-items-stretch">
                <h4 className="text-primary">{prop.degreeType}</h4>
                <span className="badge">{prop.timeline}</span>
            </div>
            <h4>{prop.Field}</h4>
            <p>{prop.description}</p>
        </div>
    )
}

export default EducationCard;