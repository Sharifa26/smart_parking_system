// src/scripts/seedSpots.ts
import mongoose from "mongoose";
import dotenv from "dotenv";
import { ParkingSpot } from "../models/ParkingSpot.js";

dotenv.config();

const uri = process.env.MONGODB_URI as string;

if (!uri) {
  throw new Error("Please add your MongoDB URI to .env");
}

const TOTAL_SPOTS = 100;
const BIKE_SPOTS = 40;
const CAR_SPOTS = 30;
const BUS_SPOTS = 30;

async function seedSpots() {
  try {
    await mongoose.connect(uri, {
      dbName: "parking_lot",
    });
    console.log("✅ Connected to MongoDB");

    await ParkingSpot.deleteMany({});
    console.log("🧹 Cleared old parking spots");

    const spots = [];

    let spotNumber = 1;

    // Bikes → small spots
    for (let i = 0; i < BIKE_SPOTS; i++) {
      spots.push({
        spotNumber: spotNumber++,
        size: "small",
      });
    }

    // Cars → medium spots
    for (let i = 0; i < CAR_SPOTS; i++) {
      spots.push({
        spotNumber: spotNumber++,
        size: "medium",
      });
    }

    // Buses → large spots
    for (let i = 0; i < BUS_SPOTS; i++) {
      spots.push({
        spotNumber: spotNumber++,
        size: "large",
      });
    }

    await ParkingSpot.insertMany(spots);
    console.log(`🚗 Seeded ${TOTAL_SPOTS} parking spots successfully!`);
  } catch (err) {
    console.error("❌ Error seeding parking spots:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

seedSpots();
