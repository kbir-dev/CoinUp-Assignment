import Payment from "../models/payment.model.js";

export const runSettlement = async (merchant_id) => {
  const payments = await Payment.find({
    merchant_id,
    status: "captured"
  });

  const gross = payments.reduce((sum, p) => sum + p.amount, 0);
  const pgFee = gross * 0.0025;
  const settlementFee = 10;
  const net = gross - pgFee - settlementFee;

  return { gross, pgFee, settlementFee, net };
};
