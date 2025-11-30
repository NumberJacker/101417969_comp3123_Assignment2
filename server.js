const express = require("express")
const userRoutes = require("./routes/user")
const employeeRoutes = require("./routes/employees")
const mongoose = require("mongoose")

const app = express()

//Creates a port and the database URL with the username and password filled in
const SERVER_PORT = process.env.SERVER_PORT || 3001
const DB_URL = "mongodb+srv://HenryWagner:Pokemon12x@nodecluster.2zthfu0.mongodb.net/comp3123_assignment_2?retryWrites=true&w=majority&appName=NodeCluster"

app.use(express.json())
app.use(express.urlencoded())
app.use(express.static('./frontend'));


//Connects server.js to the routes files
app.use("/api/v1", userRoutes)
app.use("/api/v1", employeeRoutes)

app.route("/")
    .get((req, res) => {
        res.send("<h1>MongoDB + Mongoose Example</h1>")
    })

//Connects to the MongoDB database using Mongoose    
mongoose.connect(DB_URL).then(() => {
    console.log("Connected to MongoDB")
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error)
});

app.listen(SERVER_PORT, () =>{
    console.log(`Server running at http://localhost:${SERVER_PORT}/`)
})
