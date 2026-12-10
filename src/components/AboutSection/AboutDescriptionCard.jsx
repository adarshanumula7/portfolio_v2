
function AboutDescriptionCard({heading, description}) {
    return (
        <div className="container ms-1 me-1 p -1">
            <h3>{heading}</h3>
            <br />
            {description((each) => (<><p>{each}</p><br /></>))}
        </div>
    )
}

export default AboutDescriptionCard;