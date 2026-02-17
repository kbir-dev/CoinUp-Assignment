import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  merchant_id: { type: String, required: true },
  customer_id: { type: String, required: true },
  amount: { type: Number, required: true },

  payment_token_id: { type: String, required: true, index: true },
  payment_attempt_id: { type: String, required: true, unique: true },

  status: {
    type: String,
    enum: ["created", "captured", "failed", "pending", "late_authorized"],
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);
