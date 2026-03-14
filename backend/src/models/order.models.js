import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
  },
  paymentId: {
    type: String,
  },
  paymetnSignature: {
    type: String,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
  },
});


const Order = new mongoose.model("Order", orderSchema);

export default Order;
