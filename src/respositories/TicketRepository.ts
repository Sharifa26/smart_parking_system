import { Ticket, type ITicket } from "../models/Ticket.js";

export class TicketRepository {
  async createTicket(data: ITicket) {
    return await Ticket.create(data);
  }

  async findTicketById(id: string) {
    return await Ticket.findById(id).populate("vehicle").populate("spot");
  }

  async findActiveTicketByVehicle(vehicleId: string) {
    return await Ticket.findOne({ vehicle: vehicleId, exitTime: null });
  }

  async closeTicket(
    id: string,
    exitTime: Date,
    totalAmount: number,
    isPaid: boolean
  ) {
    return await Ticket.findByIdAndUpdate(
      id,
      { exitTime, totalAmount, isPaid },
      { new: true }
    );
  }
}

export default new TicketRepository();
