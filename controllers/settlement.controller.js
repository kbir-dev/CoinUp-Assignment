    import { runSettlement } from "../services/settlement.service.js";

export const settlementRun = async (req, res) => {
  try {
    const { merchant_id } = req.body;
    const result = await runSettlement(merchant_id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
