import express from "express";
import { Message } from "../models/message.js";
import * as messageController from "../controllers/messageController.js";

const router = express.Router();

// root: /messages
router.get("/", messageController.index_get)

router.get("/create", messageController.create_get)

router.post("/", messageController.create_post)

router.get("/:id", messageController.get)

router.delete("/:id", messageController.deleteMsg)

export default router