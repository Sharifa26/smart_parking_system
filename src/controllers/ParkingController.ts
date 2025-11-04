import ParkingService from "../services/ParkingService.js";
import type { VehicleType } from "../models/Vehicle.js";


export class ParkingController {
  async vehicleEntry(numberPlate: string, type: VehicleType) {
    return await ParkingService.vehicleEntry(numberPlate, type);
  }

  async vehicleExit(numberPlate: string) {
    return await ParkingService.vehicleExit(numberPlate);
  }
}

export default new ParkingController();
