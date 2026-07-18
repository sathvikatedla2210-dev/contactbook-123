import React,{useState,useEffect} from 'react';

const ContactForm = ({ onSubmit, existing }) => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email,setEmail]=useState("");

    useEffect(() => {
        if (existing) {
            setName(existing.name);
            setPhone(existing.phone);
            setEmail(existing.email);
        }
    }, [existing]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ name, phone, email });
        setName("");
        setPhone("");
        setEmail("");
    };

    return (<form onSubmit={handleSubmit}>
        <input type="text" placeholder='Name' value={name} required onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder='Phone' value={phone} required onChange={(e) => setPhone(e.target.value)} />
        <input type="email" placeholder='Email' value={email} required onChange={(e) => setEmail(e.target.value)} />
        <button type='submit'>{existing ? "Update" : "Submit"}</button>
    </form>)
};

export default ContactForm;