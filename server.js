console.log("Starting server...");
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const Lead = require("./models/Lead")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/crm")

app.get("/", (req,res)=>{
    res.send("CRM API running")
})
app.post("/leads", async (req, res) => {

  try {
    const newLead = new Lead(req.body)

    const savedLead = await newLead.save()

    res.json(savedLead)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

})
app.get("/leads", async (req, res) => {
  try {
    const leads = await Lead.find()
    res.json(leads)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
app.delete("/leads/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id)
    res.json({ message: "Lead deleted" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})