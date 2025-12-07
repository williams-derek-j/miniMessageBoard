import express from "express"

const app = express()

app.set("view engine", "ejs")

app.listen(3000, () => {
    console.log("Server listening on 3000")
})

app.get("/", (req, res) => {
    console.log("request sent to /")
    res.render("index")
})

app.get("/about", (req, res) => {
    console.log("request sent to about")
    res.render("about")
})

app.use("/", (req, res) => {
    console.log("request 404")
    res.render("404")
})

