import { profile } from "../data/profile";

function Footer() {
    return (
        <footer className="bg-navy text-light py-4">
            <div className="container d-flex flex-column align-items-center">
                <p className="mb-2">
                    © {new Date().getFullYear()} {profile.name}
                </p>

                <p className="mb-0 opacity-75">
                    Built with React and Bootstrap
                </p>
            </div>
        </footer>
    )
}

export default Footer;