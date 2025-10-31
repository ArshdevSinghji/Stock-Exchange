import express from "express";
import cors from "cors";

import orderRouter from "./routes/orders";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

app.use("/orders", orderRouter);

app.listen(8000, () => console.log("Server running on port 8000"));
