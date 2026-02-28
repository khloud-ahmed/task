require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());

// DB Connection
async function dbconnection(){
    try {

        mongoose.connect(process.env.Url);
        console.log("db connection");
    } catch (error) {
        console.log("error");

    }
}
dbconnection();

app.use("/api", taskRoutes);
//create port 
const PORT = process.env.PORT || 3000;
//listen server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
