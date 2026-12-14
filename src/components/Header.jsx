import { profile } from "../data/profile"

function Header({navs}) {
    return (
        <header className="navbar fixed-top bg-navy text-light shadow-sm">
            <div className="container-fluid d-flex flex-row justify-content-stretch">
                <div className="d-flex flex-col">
                    <h3 className="mb-0">{profile.name}</h3>
                    <p className="mb-0 text-light opacity-75">
                        {profile.designation}
                    </p>
                </div>

                <nav className="d-flex flex-row align-items-center gap-4">
                    {navs.map(({ sectionRef, sectionName }) => (
                        <a 
                            key={sectionRef} 
                            href={sectionRef}
                            className="nav-link text-light"
                        >
                            {sectionName}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Header;