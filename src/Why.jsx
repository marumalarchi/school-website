import Card from "./Card";
import Tick from './assets/tick.png'

const why = [
        "Supportive approach towards every child",
        "Individualized learning plans",
        "Focus on communication and social skills",
        "Encouragement of independence and confidence",
        "Attention to personal development",
]

function Why () {
    const whyList = why.map((item, index) => <Card key={index} name={item} icon={Tick} purpose="why" />)

    return (
        <div className="why" id="why">
            <button className="section-btn" >Why Choose Us</button>
            <h2>Why Choose Marumalarchi</h2>
            <div className="why-cards">
                {whyList}
            </div>
        </div>
    );
}

export default Why;