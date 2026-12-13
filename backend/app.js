const express = require("express")
require("dotenv").config();
const {connectDB} = require("./config/db.config")
const {sequelize} = require("./config/db.config")
const empROutes= require('./routes/emp.routes')
const   cors = require('cors')

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json())
app.use(cors())

//db connection
connectDB();
sequelize.sync();


app.use('/api',empROutes)







//health check route
app.get("/",(req,res)=>{
    res.send("Hello from the backend server");
})

// server listening
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})