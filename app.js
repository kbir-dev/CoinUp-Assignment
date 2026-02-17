import express from "express";
import cors from "cors";
import morgan from "morgan";

import paymentRoutes from "./routes/payment.route.js";
import settlementRoutes from "./routes/settlement.route.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/payments", paymentRoutes);
app.use("/api/settlement", settlementRoutes);

export default app;
