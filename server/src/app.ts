import express from "express";
import cors from "cors";

import stateRoutes from "./routes/state";
import orderRoutes from "./routes/order";
import saleRoutes from "./routes/sale";
import filterRoutes from "./routes/filter";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/states", stateRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/filters", filterRoutes);

export default app;
