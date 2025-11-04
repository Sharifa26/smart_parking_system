import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { connectDB } from "./connection/db.js";
import ParkingRoutes from "./routes/ParkingRoutes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api/parking", ParkingRoutes);

app.get("/", (req, res) => {
  res.send("🚗 Parking Lot Server running on 3000");
});

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚗 Parking Lot Server running on port ${PORT}`);
  });
};

startServer();
