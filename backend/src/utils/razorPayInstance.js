import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config({
  path: "./src/.env",
});

const RazorpyInstance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});

export default RazorpyInstance;

