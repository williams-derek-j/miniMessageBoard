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
    console.log("request to home")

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

app.get("/message/:id", (req, res) => {
    console.log(`request to ${req.params.id}`)

    Message.findById(req.params.id)
        .then(result => {
            res.render(`message`, { title: "View Message", message: result })
        }).catch(error => {
            console.log(error)
            res.status(404).render("404", { title: "404" })
        })
})

app.delete("/message/:id", (req, res) => {
    console.log(`request to delete ${req.params.id}`)

    Message.findByIdAndDelete(req.params.id)
        .then(result => {
            res.json({ redirect: '/' })
        }).catch(error => {
            console.log(error)
        })
})

app.use("/", (req, res) => {
    console.log("request 404")
    res.status(404).render("404", { title: "404" })
})

