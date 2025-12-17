import 'dotenv/config'
import express from "express"
import morgan from "morgan"
import mongoose from "mongoose"
import messageRoutes from "./routes/messageRoutes.js"

const dbURI = process.env.dbURI
const PORT = process.env.PORT || 3000
const app = express()

const baseUrl = "/messages"

mongoose.connect(dbURI)
    .then(result => {
        app.listen(PORT, () => {
            console.log(`Server listening on ${PORT}`) })})
    .catch(error => { console.log(error) })

app.set("view engine", "ejs")

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"))
app.use((req, res, next) => {
    req.baseUrl = baseUrl

    res.locals.baseUrl = req.baseUrl;
    next();
});

app.get("/", (req, res) => {
    res.redirect(baseUrl)
})

app.get("/about", (req, res) => {
    console.log("request to about")
    res.render("about", { title: "About" })
})

app.use(baseUrl, messageRoutes)

app.use("/", (req, res) => {
    console.log("request 404")
    res.status(404).render("404", { title: "404" })
})

