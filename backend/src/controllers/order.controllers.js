import RazorpayInstance from "../utils/razorPayInstance.js";
import Order from "../models/order.models.js";
import ApiRes from "../utils/ApiResponse.js"
import ApiError from "../utils/ApiError.js"
import asyncErrorHandler from "../utils/asyncErrorHandler.js";
import crypto from "crypto";

const createOrder = asyncErrorHandler(async (req, res) => {
  const options = {
    amount: req?.body?.price || 1555,
    currency: "INR",
  };
  const order = await RazorpayInstance.orders.create(options);

  const newOrder = new Order({
    orderId: order.id,
    productId: req.body.id+"",
  });

  await newOrder.save();

  return res
    .status(201)
    .json(new ApiRes(201, order, "Order Created Successfully."));
});

const verifyOrder = asyncErrorHandler(async (req,res)=>{
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;
    // console.log(razorpay_order_id)
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
    .update(body.toString())
    .digest("hex");

    if(expectedSignature !== razorpay_signature){
        throw new ApiError(404,"Invalid Razorpay Signature.")
    }
    const order = await Order.findOne({orderId:razorpay_order_id})
    if(!order) throw new ApiError(404,"No Order Found!");

    order.paymentId = razorpay_payment_id;
    order.orderId = razorpay_order_id;
    order.paymentSignature = razorpay_signature;

    await order.save()


    res.redirect(`${process.env.CLIENT_URL}/payment-success`)

})

const getKey = asyncErrorHandler(async (req,res)=>{
    return res.status(200).json(new ApiRes(200,process.env.RAZORPAY_API_KEY,"Api Key Fetched Successfully."))
})


export {createOrder,getKey,verifyOrder};