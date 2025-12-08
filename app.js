import express from "express"
import morgan from "morgan"
import mongoose from "mongoose"
import "./models/message.js"
import { Message } from "./models/message.js";

const app = express()

const dbURI = "mongodb+srv://djtyson_db_user:cuIAzsL8eKM2r6ub@minimessageboard.z0wqbi6.mongodb.net/miniMessageBoard"
mongoose.connect(dbURI)
    .then(result => {
        app.listen(3000, () => {
            console.log("Server listening on 3000") })})
    .catch(error => { console.log(error) })

app.set("view engine", "ejs")

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

app.get("/", (req, res) => {
    console.log("request to /")

    // const messages = [{ title:"Blog 1", author:"Author 1", desc: "desc 1", content:"content 1" }, { title:"Blog 2", author:"Author 2", desc: "desc 2", content:"content 2" }, { title:"Blog 3", author:"Author 3", desc: "desc 3", content:"content 3" }]
    // res.render("index", { messages, title: "Home" })

    Message.find()
        .then(result => {
            res.render("index", { title: "Home", messages: result })
        }).catch(error => {
        console.log(error)
    })
})

app.post("/", (req, res) => {
    console.log('message created:', req.body)

    new Message(req.body).save()
        .then(result => {
            res.redirect('/')
        }).catch(error => {
            console.log(error)
    })
})

app.get("/about", (req, res) => {
    console.log("request to about")
    res.render("about", { title: "About" })
})

app.get("/create", (req, res) => {
    console.log("request to create")
    res.render("create", { title: "Create", model: Message })
})

app.use("/", (req, res) => {
    console.log("request 404")
    res.status(404).render("404", { title: "404" })
})

