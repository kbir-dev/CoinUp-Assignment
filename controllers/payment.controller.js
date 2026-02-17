import { recordPayment } from "../services/payment.service.js";

export const createPayment = async (req, res) => {
  try {
    const payment = await recordPayment(req.body);
    res.status(201).json({ success: true, data: payment });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
