function AchievementCard(prop) {
    return (
        <div className="flex-row">
            <span className="badge text-bg-light">{prop.highlight}</span>
            <div className="container">
                <h3>{prop.heading}</h3>
                <p>{prop.description}</p>
            </div>
        </div>
    )
}

export default AchievementCard;