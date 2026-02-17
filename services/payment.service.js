import Payment from "../models/payment.model.js";
import Wallet from "../models/wallet.model.js";

export const recordPayment = async (payload) => {
  const {
    merchant_id,
    customer_id,
    amount,
    payment_token_id,
    payment_attempt_id,
    status
  } = payload;

  // Idempotency: same attempt again?
  const existingAttempt = await Payment.findOne({ payment_attempt_id });
  if (existingAttempt) {
    return existingAttempt;
  }

  // Save attempt
  const payment = await Payment.create(payload);

  // If captured, handle coins
  if (status === "captured") {
    const alreadyCaptured = await Payment.findOne({
      payment_token_id,
      status: "captured",
      _id: { $ne: payment._id }
    });

    if (!alreadyCaptured) {
      const coins = Math.floor(amount * 0.05);

      await Wallet.findOneAndUpdate(
        { customer_id, merchant_id },
        { $inc: { coins } },
        { upsert: true, new: true }
      );
    }
  }

  return payment;
};
