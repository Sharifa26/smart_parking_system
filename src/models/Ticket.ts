import mongoose, {
  Schema,
  Model,
  type HydratedDocument,
  Types,
} from "mongoose";

export interface ITicket {
  ticketNumber: string;
  vehicle: Types.ObjectId; 
  parkingSpot: Types.ObjectId; 
  entryTime: Date;
  exitTime?: Date;
  totalAmount?: number;
  isPaid: boolean;
}


export type TicketDocument = HydratedDocument<ITicket>;


const TicketSchema = new Schema<ITicket>(
  {
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
    },
    vehicle: {
      type: Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },
    parkingSpot: {
      type: Schema.Types.ObjectId,
      ref: "ParkingSpot",
      required: true,
    },
    entryTime: {
      type: Date,
      default: Date.now,
    },
    exitTime: {
      type: Date,
    },
    totalAmount: {
      type: Number,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_, ret) {
        delete (ret as any).__v;
      },
    },
  }
);

export const Ticket: Model<ITicket> = mongoose.model<ITicket>(
  "Ticket",
  TicketSchema
);
