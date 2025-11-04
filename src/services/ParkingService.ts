import vehicleRepo from "../respositories/VehicleRepository.js";
import parkingSpotRepo from "../respositories/ParkingSpotRepository.js";
import ticketRepo from "../respositories/TicketRepository.js";
import type { VehicleType } from "../models/Vehicle.js";

export class ParkingService {
  /**
   * Vehicle Entry Flow
   */
  //1 - Check if vehicle exists
  async vehicleEntry(numberPlate: string, type: VehicleType) {
    let vehicle = await vehicleRepo.findVehicleByNumber(numberPlate);

    if (!vehicle) {
      vehicle = await vehicleRepo.createVehicle({ numberPlate, type });
    }
    //2 - Check if vehicle is already parked the check if ticket exists
    const existingTicket = await ticketRepo.findActiveTicketByVehicle(
      vehicle._id.toString()
    );
    if (existingTicket) {
      throw new Error("Vehicle is already parked!");
    }

    let size = "";
    if (type === "car") {
      size = "medium";
    } else if (type === "bike") {
      size = "small";
    } else if (type === "bus") {
      size = "large";
    }

    //3 - Find available spot
    const spot = await parkingSpotRepo.findAvailableSpot(size);
    if (!spot) {
      throw new Error("No parking spot available for this vehicle type!");
    }

    await parkingSpotRepo.updateSpotStatus(spot._id.toString(), {
      isOccupied: true,
      parkedVehicle: vehicle._id,
    });

    //4 - Create ticket
    const ticket = await ticketRepo.createTicket({
      vehicle: vehicle._id,
      parkingSpot: spot._id,
      entryTime: new Date(),
      exitTime: undefined,
      totalAmount: 0,
      ticketNumber: `T-${Date.now()}`,
      isPaid: false,
    });

    return {
      message: "Vehicle parked successfully",
      ticketId: ticket._id,
      spotId: spot._id,
      vehicleId: vehicle._id,
    };
  }

  /**
   * Vehicle Exit Flow
   */
  async vehicleExit(numberPlate: string) {
    //1 - Find vehicle
    const vehicle = await vehicleRepo.findVehicleByNumber(numberPlate);
    if (!vehicle) throw new Error("Vehicle not found!");

    //2 - Find active ticket
    const ticket = await ticketRepo.findActiveTicketByVehicle(
      vehicle._id.toString()
    );
    if (!ticket) throw new Error("No active parking found for this vehicle!");

    const entryTime = ticket.entryTime;
    const exitTime = new Date();
    const durationHours = Math.ceil(
      (exitTime.getTime() - entryTime.getTime()) / (1000 * 60 * 60)
    );

    let ratePerHour = 0;
    if (vehicle.type === "car") {
      ratePerHour = 20;
    } else if (vehicle.type === "bike") {
      ratePerHour = 10;
    } else if (vehicle.type === "bus") {
      ratePerHour = 30;
    }
    const totalFee = durationHours * ratePerHour;

    //Update ticket with exit details
    await ticketRepo.closeTicket(
      ticket._id.toString(),
      exitTime,
      totalFee,
      true
    );

    // Free up the parking spot
    await parkingSpotRepo.updateSpotStatus(ticket.parkingSpot._id.toString(), {
      isOccupied: false,
      $unset: { parkedVehicle: "" } as any,
    });

    return {
      message: "Vehicle exited successfully",
      totalAmount: totalFee,
      duration: durationHours + " hours",
    };
  }
}

export default new ParkingService();
