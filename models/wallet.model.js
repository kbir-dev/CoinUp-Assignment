import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  customer_id: String,
  merchant_id: String,
  coins: { type: Number, default: 0 }
});

walletSchema.index({ customer_id: 1, merchant_id: 1 }, { unique: true });

export default mongoose.model("Wallet", walletSchema);
