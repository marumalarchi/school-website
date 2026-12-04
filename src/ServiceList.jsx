import special from './assets/specialedu.png'
import learning from './assets/learning.png'
import speech from './assets/speech.png'
import writing from './assets/writing.png'
import hyper from './assets/hyper.png'
import autism from './assets/autism.png'
import communication from './assets/communication.png'
import personal from './assets/personal.png'
import Card from './Card.jsx'

const services = [
    {
        Name: "Special Education",
        Icon: special
    },
    {
        Name: "Learning Disability",
        Icon: learning
    },
    {
        Name: "Speech Impairment",
        Icon: speech
    },
    {
        Name: "Writing Practice",
        Icon: writing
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