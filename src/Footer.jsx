const links = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Why Choose Us", href: "#why" },
    { name: "Gallery", href: "#gallery" },
    { name: "Enquire Now", href: "#enquiry" },
    { name: "Contact Us", href: "#contact" }
];

function Footer(props) {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-about">
                    <div className="footer-brand">
                        <img className="footer-logo" src="/logo.png" alt="Marumalarchi logo"/>
                        <h5>Marumalarchi Special Education Centre</h5>
                    </div>
                    <p>
                        Special school in Mannargudi, Tamil Nadu. 
                        A caring, inclusive and supportive learning 
                        environment with individualised educational 
                        support for children with special educational needs.
                    </p>
                </div>

                <div className="footer-links">
                    <h5>Quick Links</h5>
                    <ul>
                        {links.map((link) => (
                            <li key={link.name}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-contact">
                    <h5>Contact</h5>
                    <p><a href={`tel:+91${props.data.phone}`}>{props.data.phone}</a></p>
                    <p><a href={`tel:+91${props.data.secondary}`}>{props.data.secondary}</a></p>
                    <p>{props.data.address}</p>
                    <a className="btn enquire" style={{marginBottom: "15px"}} href={`https://wa.me/91${props.data.phone}`} target="_blank" rel="noopener noreferrer">
                        WhatsApp Us
                    </a>
                </div>
            </div>

            <p className="footer-copy">
                © 2026 Marumalarchi Special Education Centre. All Rights Reserved.
            </p>
        </footer>
    );
}

export default Footer;
