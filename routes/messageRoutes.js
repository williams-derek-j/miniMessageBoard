import express from "express";
import { Message } from "../models/message.js";

const router = express.Router();

// for partials to have baseUrl
router.use((req, res, next) => {
    res.locals.baseUrl = req.baseUrl
    next()
})

router.get("/", (req, res) => {
    console.log("request to home")

    Message.find()
        .then(result => {
            res.render("index", { baseUrl: req.baseUrl, title: "Home", messages: result })
        }).catch(error => {
        console.log(error)
    })
})

router.post("/", (req, res) => {
    console.log('message created:', req.body)

    new Message(req.body).save()
        .then(result => {
            res.redirect(`${req.baseUrl}`)
        }).catch(error => {
        console.log(error)
    })
})

router.get("/create", (req, res) => {
    console.log("request to create")
    res.render("create", { baseUrl: req.baseUrl, title: "Create", model: Message })
})

router.get("/:id", (req, res) => {
    console.log(`request to ${req.params.id}`)

    Message.findById(req.params.id)
        .then(result => {
            res.render(`message`, { baseUrl: req.baseUrl, title: "View Message", message: result })
        }).catch(error => {
        console.log(error)
        res.status(404).render("404", { title: "404" })
    })
})

router.delete("/:id", (req, res) => {
    console.log(`request to delete ${req.params.id}`)
    console.log('rb',req.body)

    Message.findByIdAndDelete(req.params.id)
        .then(result => {
            res.json({ redirect: '/' })
        }).catch(error => {
        console.log(error)
    })
})

export default router