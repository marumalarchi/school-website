function Contact(props) {
    return(
        <div className="contact" id="contact">
            <div className="contact-head">
                <button className="section-btn">Contact Us</button>
                <h2>Visit or Get in Touch</h2>
            </div>
            <div className="contact-content">
                <div className="contact-info">
                    <h4>Marumalarchi Special Education Centre</h4>
                    <div>
                        <p className="contact-label">Phone</p>
                        <p><a href={`tel:+91${props.data.phone}`}>{props.data.phone}</a></p>
                        <p><a href={`tel:+91${props.data.secondary}`}>{props.data.secondary}</a></p>
                    </div>
                    <div>
                        <p className="contact-label">Address</p>
                        <p>{props.data.address}</p>
                    </div>
                    <div>
                        <p className="contact-label">Opening Hours</p>
                        <p>{props.data.hours}</p>
                    </div>
                    <a className="btn enquire" href={`https://wa.me/91${props.data.phone}`} target="_blank" rel="noopener noreferrer">
                        WhatsApp Us
                    </a>
                </div>
                <div className="map">
                    <div className="map-frame">
                        {props.data.map
                            ? <iframe title="Map showing Marumalarchi Special Education Centre" src={props.data.map} loading="lazy" allowFullScreen></iframe>
                            : <p>Map will be shown here soon.</p>}
                        <span className="map-name">Marumalarchi Special Education Centre</span>
                    </div>
                    <a className="btn explore map-btn" href={props.data.mapLink} target="_blank" rel="noopener noreferrer">
                        Open in Google Maps
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Contact;
