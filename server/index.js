// Load packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Create express app
const app = express();
app.use(express.json());
app.use(cors());

// Database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log("BIT MongoDB connected"))
  .catch(err => console.log("connection error:", err));

// Schema + Model
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  dept: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true }, 
  address: { type: String, required: true }, 
  year: { type: String, required: true }   
});

const Person = mongoose.model("Person", personSchema, "students");

// Read route
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Create route
app.post("/", async (req, res) => {
  try {
    console.log("Received from client:", req.body);

    const person = await Person.create({
      name: req.body.name,
      age: req.body.age,
      dept: req.body.dept,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address, 
      year: req.body.year        
    });

    res.status(201).json(person);
  } catch (e) {
    console.error("Error creating person:", e.message);
    res.status(400).json({ error: e.message });
  }
});

// Update route
app.put("/:id", async (req, res) => {
  try {
    const updatedPerson = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: req.body.age,
        dept: req.body.dept,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address, 
        year: req.body.year        
      },
      { new: true } // return updated document
    );
    if (!updatedPerson) return res.status(404).json({ error: "Student not found" });
    res.json(updatedPerson);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete route
app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Start server
app.listen(4000, () => console.log("Server is running at http://localhost:4000"));
