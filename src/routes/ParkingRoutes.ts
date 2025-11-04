import express from "express";
import ParkingController from "../controllers/ParkingController.js";

const router = express.Router();

router.post("/entry", async (req, res) => {
  const { numberPlate, type } = req.body;
  const result = await ParkingController.vehicleEntry(numberPlate, type);
  res.status(200).json(result);
});

router.post("/exit", async (req, res) => {
  const { numberPlate } = req.body;
  const result = await ParkingController.vehicleExit(numberPlate);
  res.status(200).json(result);
});

export default router;
