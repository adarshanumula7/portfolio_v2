function ProjectCard(prop) {
    return (
        <div className="flex-col">
            <h3>{prop.name}</h3>
            <p>{prop.skills}</p>
            <div class="links_timeline" className="flex-row">
                {prop.links((link) => <a href="{link.url}">{link.name}</a>)}
                <span className="badge">{prop.timeline}</span>
            </div>
            <p>{prop.description}</p>
        </div>
    )
}

export default ProjectCard;