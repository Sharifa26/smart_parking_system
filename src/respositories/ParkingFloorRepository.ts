import {ParkingFloor, type IParkingFloor} from "../models/ParkingFloor.js";

export class ParkingFloorRepository {
  async createFloor(data: IParkingFloor) {
    return await ParkingFloor.create(data);
  }

  async getAllFloors() {
    return await ParkingFloor.find().populate("parkingSpots");
  }

  async getFloorById(id: string) {
    return await ParkingFloor.findById(id).populate("parkingSpots");
  }

  async addSpotToFloor(floorId: string, spotId: string) {
    return await ParkingFloor.findByIdAndUpdate(
      floorId,
      { $push: { parkingSpots: spotId } },
      { new: true }
    );
  }
}

export default new ParkingFloorRepository();
