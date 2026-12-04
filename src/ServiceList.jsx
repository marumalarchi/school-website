import cap from './assets/cap.png'
import book from './assets/book.png'
import mic from './assets/mic.png'
import pen from './assets/pen.png'
import hyper from './assets/hyper.png'
import autism from './assets/autism.png'
import communication from './assets/communication.png'
import personal from './assets/personal.png'
import Card from './Card.jsx'

const services = [
    {
        Name: "Special Education",
        Icon: cap
    },
    {
        Name: "Learning Disability",
        Icon: book
    },
    {
        Name: "Speech Impairment",
        Icon: mic
    },
    {
        Name: "Writing Practice",
        Icon: pen
    },
    {
        Name: "Hyper Activity",
        Icon: hyper
    },
    {
        Name: "Autism",
        Icon: autism
    },
    {
        Name: "Communication & Social Skills",
        Icon: communication
    },
    {
        Name: "Personal Development & Independence",
        Icon: personal
    }
];

function ServiceList() {

const serviceLists = services.map((service, index) => <Card key={index} name={service.Name} icon={service.Icon} purpose="service" />)

    return (
        <div className="service-list" id="services">
            <button className="section-btn">Our Services</button>
            <h2>Educational Support for Every Child</h2>
            <p>Individual, patient, step-by-step educational support for every child.</p>
            <div className="service-cards">
                {serviceLists}
            </div>
        </div>
    );
}

export default ServiceList;