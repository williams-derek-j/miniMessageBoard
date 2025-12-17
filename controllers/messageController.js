import { body, validationResult, matchedData } from "express-validator"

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

    res.render("create", { baseUrl: req.baseUrl, title: "Create", data: undefined })
}

const alphaErr = `must only contain letters.`
const alphaNumPuncErr = `must only contain letters, numbers or punctuation.`
const lenErr = (min = 1,max = 128) => { return `must be between ${min} and ${max} characters.` }

const validateMessage = [
    body("title").trim()
        .isLength({ min: 1, max: 128 }).withMessage(`Title ${lenErr(1, 128)}`),
    body("author").trim()
        .isAlpha().withMessage(`Author ${alphaErr}`)
        .isLength({ min: 1, max: 64 }).withMessage(`Author ${lenErr(1, 64)}`),
    body("desc").trim()
        .matches(/^[A-Za-z0-9 .,!'’"()-]+$/).withMessage(`Description ${alphaNumPuncErr}`)
        .isLength({min: 0, max: 256 }).withMessage(`Description ${lenErr(1, 256)}`),
    body("content").trim()
        .isLength({ min: 1, max: 400 }).withMessage(`Content ${lenErr(1, 400)}`),
]

const create_post = [validateMessage, (req, res) => {
    console.log('message created:', req.body)

    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        res.status(400).render("create", { baseUrl: req.baseUrl, title: "Create", errors: errors.array(), data: req.body })
    } else {
        new Message(matchedData(req)).save()
            .then(result => {
                res.redirect(`${req.baseUrl}`)
            }).catch(error => {
                console.log(error)
            })
    }
}]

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