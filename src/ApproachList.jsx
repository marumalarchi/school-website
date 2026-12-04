import Card from "./Card";

const approaches = [
        "Individual Attention",
        "Child-Centred Learning",
        "Supportive Environment",
        "Communication Skills",
        "Independence",
        "Confidence"  
];

function ApproachList() {

    const approachLists = approaches.map((approach, index) => <Card key={index} name={approach} num={index + 1} purpose="approach" />)


    return (
        <div className="service-list" id="approach" style={{backgroundColor: "#f7fbff"}}>
            <button className="section-btn">Our Approaches</button>
            <h2>Every Child Has Their Own Way of Learning.</h2>
            <p>We begin by understanding the child, then build learning around their pace and strengths.</p>
            <div className="service-cards">
                {approachLists}
            </div>
        </div>
    );
}

export default ApproachList;