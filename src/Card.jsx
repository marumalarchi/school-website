function Card(props) {
    return props.purpose === "why" ? (
        <div className="card why-card">
            <div className="card-body cards-body" style={{display: "flex", flexDirection: "row", justifyContent:"left", gap: "20px"}}>
                {props.icon && <img src={props.icon} alt="icon" />}
                {props.name && <h5>{props.name}</h5>}
            </div>
        </div>
    ) : (
        <div className="card cards">
            <div className="card-body cards-body">
                {props.num && <button className="section-btn" style={{ borderRadius: "50%" }}>{props.num}</button>}
                {props.icon && <img src={props.icon} alt="icon" />}
                {props.name && <h5>{props.name}</h5>}
            </div>
        </div>
    );
}

export default Card;