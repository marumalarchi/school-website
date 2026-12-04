import { useState } from "react";

const links = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Why Choose Us", href: "#why" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact us", href: "#contact" }
];

function Navbar() {
    const [open, setOpen] = useState(false);

    const closeMenu = () => setOpen(false);

    return(
        <>
        <div className="navBar">
            <div className="logoContainer">
                <img className="logo" src="/logo.png" alt="Marumalarchi logo"/>
                <h5 style={{ color: "#0b204f", margin: "auto", fontWeight: "bold" }}>
                    Marumalarchi 
                    Special Education Centre</h5>
            </div>
            <div className={open ? "navLinks open" : "navLinks"}>
                {links.map((link) => (
                    <a key={link.name} className="btn links" href={link.href} onClick={closeMenu}>
                        {link.name}
                    </a>
                ))}
                <a className="btn enquire menu-enquire" href="#enquiry" onClick={closeMenu}>Enquire Now</a>
            </div>
            <a className="btn enquire" href="#enquiry">Enquire Now</a>
            <button
                className="menu-btn"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}>
                {open ? "✕" : "☰"}
            </button>
        </div>
        </>
    );
}

export default Navbar;