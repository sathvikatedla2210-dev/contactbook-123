console.log(__filename);
const express=require('express');
const cors=require('cors');
const connectdb=require('./config/db');
const Contact=require('./contact');

const app=express();
connectdb();

app.use(cors());

app.use(express.json());

//create contact
app.post("/api/contacts",async(req,res) =>{
    const newContact=await Contact.create(req.body);
    res.send(newContact);
})

//get all contacts
app.get("/api/contacts",async(req,res) =>{
    const contacts=await Contact.find();
    res.send(contacts);
})

//update contact
app.put("/api/contacts/:id",async(req,res) =>{
    const updatedContact=await Contact.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.send(updatedContact);
});

//delete contact
app.delete("/api/contacts/:id",async(req,res) =>{
    await Contact.findByIdAndDelete(req.params.id);
    res.send({message:"contact deleted"});
});

app.listen(5000,()=>{console.log("server running on port 5000")});