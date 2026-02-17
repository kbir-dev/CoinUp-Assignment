import express from "express";
import { settlementRun } from "../controllers/settlement.controller.js";

const router = express.Router();

router.post("/run", settlementRun);

export default router;
