import Product from "../models/product.models.js";
import ApiRes from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js"
import asyncErrorHandler from "../utils/asyncErrorHandler.js";
import { deleteImageHelper, uploadImageHelper } from "../helper/cloudinary.js";

const createProduct = asyncErrorHandler(async (req,res)=>{
    if(!req.body && !req.file){
        throw new ApiError(400,"Couldn't Create Product.")
    }
    // console.log(req.file)
    const mediaResult = await uploadImageHelper(req.file.path);
    const newProduct = {...req.body,image:mediaResult.url,imageId:mediaResult.public_id}
    const product = new Product(newProduct);
    await product.save()
    return res.status(201).json(new ApiRes(201,product,"Product Created Successfully."))
})
const deleteProduct = asyncErrorHandler(async (req,res)=>{
    const {id} = req.params;
    const product = await Product.findById(id)
    deleteImageHelper(product.imageId)
    await Product.deleteOne({_id:id});
    return res.status(200).json(new ApiRes(200,product,"Product Deleted Successfully."))
})
const getProducts = asyncErrorHandler(async (req,res)=>{
    const products = await Product.find();
    return res.status(200).json(new ApiRes(200,products,"Products Fetched Successfully."))
})

export {createProduct,deleteProduct,getProducts};