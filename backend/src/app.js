import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import productRouter from "./routes/product.routes.js"
import globalErrorHandler from "./utils/globalErrorHandler.js"
import orderRoute from "./routes/order.routes.js"


const app = express();

//middlewares
app.use(cors());
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))
app.use(cookieParser())

//routes
app.use("/product",productRouter)
app.use("/order",orderRoute)

//GEH
app.use(globalErrorHandler)

// RazorPay Integration (refer LMS, Razor projects)

// backend -->
// npm i razorpay
// instance (key_id,key_secret)
// order model ( *orderId, *paymentId,*paymentSignature, optional --> status,userId,productId)
// order controllers (createorder,getkey,verifyorder)
// import crypto from "crypto" in controllers for verifyOrder Controller
// order routes

// frontend -->
// add razorpay cdn in index.html
// on buy click 
// getkey call
// create order api call
// options
// const  razor = await new Razorpay(options) or await new window.Razorpay(options)
// razor.open()

// Cloudinary 

//backend
// write upload & delete helper 
// config cloudinary in both upload and delete helper
// in upload helper unlinkSync file on success and error also
// create upload --> multer instance in same file of helper
// use upload.single("filedName") --> in route as a middleware
// while developing controller when needed upload(and get url) and delete image
// store into db


//frontend
// create formdata 
// append file & other data fileds in formdata (e.target.files[0])
// file field --> req.file, other data files --> req.body --> in backend controller
// send to the backend


export default app;