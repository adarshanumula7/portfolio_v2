
function Header(prop) {
    return (
        <header>
            <h3>{prop.name}</h3>
            <p className="text-primary">{prop.mainRole}</p>

            <nav>
                {prop.navs((sectionRef, sectionName) => (<a href="{sectionRef}">{sectionName}</a>))}
            </nav>
            
        </header>
    )
}

export default Header;