import {
  Vehicle,
  type IVehicle,
  type VehicleDocument,
} from "../models/Vehicle.js";

export type VehicleInput = Pick<IVehicle, "numberPlate" | "type" | "ownerName">;

export class VehicleRepository {
  async createVehicle(data: VehicleInput): Promise<VehicleDocument> {
    const vehicle = new Vehicle({
      ...data,
      entryTime: new Date(),
    });
    return vehicle.save();
  }

  async findVehicleById(id: string) {
    return await Vehicle.findById(id);
  }

  async findVehicleByNumber(numberPlate: string) {
    return await Vehicle.findOne({ numberPlate });
  }

  async getAllVehicles() {
    return await Vehicle.find();
  }

  async deleteVehicle(id: string) {
    return await Vehicle.findByIdAndDelete(id);
  }
}

export default new VehicleRepository();
