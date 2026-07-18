import React from 'react';
//import React, { useEffect } from "react";
import API from './api';
import "./App.css";
import ContactForm from './contactForm';
import ContactList from './contactList';
const App = () => {
  const [contacts, setContacts] = React.useState([]);
  const [editContact, setEditContact] = React.useState(null);
  console.log(editContact);
  //load all contacts from the backend

  const fetchContacts = async () => {
    const res= await API.get("/");
    setContacts(res.data);
  };

   React.useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async (data) => {
    await API.post("/", data);
    fetchContacts();
    console.log("Sent succesfully");
  };

  //Delete contact
  const deleteContact = async (id) => {
    await API.delete(`/${id}`);
    fetchContacts();
  };

  //update contact
  const updateContact = async (data) => {
    await API.put(`/${editContact._id}`, data);
    setEditContact(null);
    fetchContacts();
  };

 
  return (

    <div>
      <ContactForm onSubmit = {editContact ? updateContact : addContact} existing = {editContact} />
      <ContactList contacts={contacts}
       onDelete={deleteContact} 
       onEdit={setEditContact} />
    </div>
  );
};

export default App;