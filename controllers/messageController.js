// index, read, create_get, create_post, delete

import { Message } from "../models/message.js";

const get = (req, res) => {
    console.log(`request to ${req.params.id}`)

    Message.findById(req.params.id)
        .then(result => {
            res.render(`message`, { baseUrl: req.baseUrl, title: "View Message", message: result })
        }).catch(error => {
            console.log(error)
            res.status(404).render("404", { title: "404" })
        })
}

const index_get = (req, res) => {
    console.log("request to home")

    Message.find()
        .then(result => {
            res.render("index", { baseUrl: req.baseUrl, title: "Home", messages: result })
        }).catch(error => {
        console.log(error)
    })
}

const create_get = (req, res) => {
    console.log("request to create")

    res.render("create", { baseUrl: req.baseUrl, title: "Create" })
}

const create_post = (req, res) => {
    console.log('message created:', req.body)

    new Message(req.body).save()
        .then(result => {
            res.redirect(`${req.baseUrl}`)
        }).catch(error => {
        console.log(error)})
}

const deleteMsg = (req, res) => {
    console.log(`request to delete ${req.params.id}`)

    Message.findByIdAndDelete(req.params.id)
        .then(result => {
            res.json({ redirect: '/' })
        }).catch(error => {
            console.log(error)
        })
}

export {
    get,
    index_get,
    create_get,
    create_post,
    deleteMsg,
}