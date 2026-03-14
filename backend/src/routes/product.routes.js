import express from "express"
import { createProduct, deleteProduct, getProducts } from "../controllers/product.controllers.js";
import { upload } from "../helper/cloudinary.js";

const router = express.Router();

router.route("/")
    .get(getProducts)
    .post(upload.single("image"),createProduct);

router.delete("/:id",deleteProduct);

export default router;