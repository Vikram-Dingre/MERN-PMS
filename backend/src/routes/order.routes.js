import express from "express"
import { createOrder, getKey, verifyOrder } from "../controllers/order.controllers.js";

const router = express.Router()

router.get("/getkey",getKey)
router.post("/create",createOrder)
router.post("/verify",verifyOrder)

export default router;