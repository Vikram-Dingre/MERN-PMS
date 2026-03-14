import mongoose from "mongoose";

const productShema = new mongoose.Schema({
    image:{
        type:String,
        required:true,
        trim:true
    },
    imageId:{
        type:String
    },
    title:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
},{timestamps:true});

const Product = mongoose.model("Product",productShema);

export default Product;