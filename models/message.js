import mongoose from "mongoose"
const Schema = mongoose.Schema

const messageSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    desc: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
}, { timestamps: true })

export const Message = mongoose.model("Message", messageSchema)