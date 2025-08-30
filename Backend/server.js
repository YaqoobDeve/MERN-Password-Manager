const express = require("express")
const app = express()
const cors = require('cors')
require('dotenv').config()
app.use(cors())
const {MongoClient, Collection } =  require('mongodb')
const dbName = 'passman'
const bodyparser = require('body-parser')
app.use(bodyparser.json())
const uri = 'mongodb://localhost:27017'
const client = new MongoClient(uri)
const port = 8080
client.connect()
app.get("/",async (req,res)=>{
    const db = client.db(dbName)
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})
app.post("/",async (req,res)=>{
    const password = req.body
    const db = client.db(dbName)
    const collection = db.collection('passwords');
    const findResult = await collection.insertOne(password)
    res.send({success:true,result:findResult})
})
app.delete("/",async (req,res)=>{
    const password = req.body
    const db = client.db(dbName)
    const collection = db.collection('passwords');
    const findResult = await collection.deleteOne(password)
    res.send({success:true,result:findResult})
})

app.listen(port,()=>{
    console.log(`listening on port http://localhost:${port}`)
})