function AboutUs(props) {
    return(
        <div className="about-us" id="about">
            <img className="banner" src="/og-image.jpg" alt="Banner" />
            <div className="about-us-content">
                <button className="section-btn" style={{width: "100px"}}>About Us</button>
                <h1>About Marumalarchi Special Education Centre</h1>
                <p>Marumalarchi Special Education Centre is dedicated to supporting 
                   children with special educational needs. Our centre focuses on 
                   providing an inclusive, caring and supportive learning environment 
                   where every child gets the opportunity to learn, grow and develop 
                   according to their individual abilities.
                </p>
                <p>We aim to improve children’s 
                   communication, social interaction, learning skills, independence and 
                   confidence through personalised educational support. Our mission is to 
                   empower every child to reach their full potential with care, patience and encouragement.
                </p>
                <div className="educator">
                    <h2>Meet Our Special Educator</h2>
                    <div className="card educator-card">
                        <div className="card-body">
                            <h4 className="card-title" style={{ color: "#128c4a", fontSize:"1rem", fontWeight:"bold" }}>SPECIAL EDUCATOR</h4>
                            <h3 style={{ fontSize:"1.5rem", fontWeight: "bold" }}>{props.educatorName}</h3>
                            <p className="card-subtitle fg-3" style={{ fontWeight: "bold" }}>{props.educatorQualification}</p>
                            <p className="card-text">Supporting every child with care, patience and encouragement.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutUs;