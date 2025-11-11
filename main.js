const express = require("express")
const connectToDB = require("./config/connectToMongoDB")
const usersRouter = require("./routes/user.route")

const app = express()
app.use(express.json())
connectToDB()

app.use("/users",usersRouter)

app.get("/",(req,res) => {
    res.send("this is / request")
})


app.listen(3030,() => {
    console.log("server running on http://localhost:3030")
})