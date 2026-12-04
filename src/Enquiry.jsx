import { useState } from 'react'

const info = {
    name: "",
    phone: "",
    age: "",
    type: "",
    message: ""
}

function Enquiry(props) {

    const [form, setForm] = useState(info);

    function handleInput(event) {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    }
    
    function handleSubmit(e) {
        e.preventDefault();

        const message = `New Enquiry
        Parent Name: ${form.name}
        WhatsApp Number: ${form.phone}
        Age: ${form.age}
        Enquiry Type: ${form.type}
        Message: ${form.message}`;

        const whatsappURL = `https://wa.me/91${props.phone}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
        setForm(info);
    }

    return(
        <div className="enquireContainer" id="enquiry">
            <div className="enquireText">
                <h2>Let Us Help Your Child Take the Next Step.</h2>
                <p>Have questions about our educational support?<br/> 
                Contact us to learn more about our centre and how we can support your child.</p>
            </div>
            <div className="formContainer">
                <form onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label className="form-label" htmlFor="name">Parent Name*</label>
                        <input className="form-control" id="name" name="name" value={form.name} onChange={handleInput} required></input>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="number">WhatsApp Number*</label>
                        <input className="form-control" id="number" type="tel" pattern="[0-9]+" minLength={10} maxLength={10} name="phone" value={form.phone} onChange={handleInput} required></input>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="age">Age*</label>
                        <input className="form-control" id="age" type="number" min="1" max="20" name="age" value={form.age} onChange={handleInput} required></input>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="type">Enquiry Type*</label>
                        <select className="form-control" id="type" name="type" value={form.type} onChange={handleInput} required>
                            <option value="" >Choose one</option>
                            <option value="Admission">Admission</option>
                            <option value="Learning Support">Learning Support</option>
                            <option value="General Enquiry">General Enquiry</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="message">Message</label>
                        <textarea className="form-control" id="message" name="message" value={form.message} onChange={handleInput} rows="5"></textarea>
                    </div>
                    <button className="btn enquire" type="submit">Send</button>
                </form>
            </div>
        </div>
    );
}

export default Enquiry;