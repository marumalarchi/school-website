function HeroSection(props) {

  const whatsapp = `https://wa.me/91${props.phone}`;

  return (
    <div className="hero-section">
        <div className="hero-content">
            <h5 className="btn" style={{ backgroundColor: "#e3f5ec", color: "#128c4a", borderRadius: "20px", fontWeight: "bold" }}>
                Mannargudi ‧ Special Education Centre
            </h5>
            <h1 className="hero-title" >Every Child Deserves <br />the Opportunity to <br />
                <em style={{ color:"#1f8a5b" }}>Learn, Grow and Shine.</em>
            </h1>
            <p>Empowering students to achieve their full potential.</p>
            <div style={{ display: "flex", alignItems: "space-between", gap: "15px", marginTop: "10px" }}>
                <a href="#services" className="btn explore">Explore Our Centre</a>
                <a href={whatsapp} className="btn enquire">Enquire on Whatsapp</a>
            </div>
        </div>
        <div>
            <img src="/logo.png" className="hero-logo" alt="Hero Image" />
        </div>
    </div>
  );
}

export default HeroSection;