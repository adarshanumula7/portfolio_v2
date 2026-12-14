function ContactCard(prop) {
    let cardlink = prop.link;
    if (cardlink.endswith("@gmail.com")){
        cardlink = "mailto:" + cardlink;
    }
    
    return (
        <div className="flex-row" href={cardlink}>
            <img src={prop.imgsrc} className="badge text-bg-light">{prop.highlight} </img>
            <div className="container">
                <h3>{prop.heading}</h3>
                <p>{prop.description}</p>
            </div>
        </div>
    )
}