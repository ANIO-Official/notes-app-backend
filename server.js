require('dotenv').config()
require('./config/db-connection') //MongoConnection
const express = require('express')
const cors = require('cors')
const routes = require('./routes')

const app = express()
const PORT = process.env.PORT || 3000

//Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));

//Routes
app.use(routes);
 

app.listen(PORT, ()=>{
    console.log(`[ Server is running ] http://localhost:${PORT}`)
})