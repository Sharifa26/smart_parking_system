import {ParkingSpot, type IParkingSpot}  from "../models/ParkingSpot.js";

export class ParkingSpotRepository {
  async createSpot(data: IParkingSpot) {
    return await ParkingSpot.create(data);
  }

  async findAvailableSpot(size: string) {
    return await ParkingSpot.findOne({
      size,
      isOccupied: false,
      isUnderMaintenance: false,
    });
  }

  async updateSpotStatus(id: string, updates: any) {
    return await ParkingSpot.findByIdAndUpdate(id, updates, { new: true });
  }

  async getAllSpots() {
    return await ParkingSpot.find();
  }

  async markUnderMaintenance(id: string, status: boolean) {
    return await ParkingSpot.findByIdAndUpdate(
      id,
      { isUnderMaintenance: status },
      { new: true }
    );
  }
}

export default new ParkingSpotRepository();
