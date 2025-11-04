import mongoose, {
  Schema,
  Model,
  type HydratedDocument,
  Types,
} from "mongoose";

export enum ParkingSpotSize {
  SMALL = "small",
  MEDIUM = "medium",
  LARGE = "large",
}

export interface IParkingSpot {
  spotNumber: number;
  size: ParkingSpotSize;
  isOccupied: boolean;
  isUnderMaintenance: boolean;
  parkedVehicle?: Types.ObjectId;
}

export type ParkingSpotDocument = HydratedDocument<IParkingSpot>;

const ParkingSpotSchema = new Schema<IParkingSpot>(
  {
    spotNumber: {
      type: Number,
      required: true,
    },
    size: {
      type: String,
      enum: Object.values(ParkingSpotSize),
      required: true,
    },
    isOccupied: {
      type: Boolean,
      default: false,
    },
    isUnderMaintenance: {
      type: Boolean,
      default: false,
    },
    parkedVehicle: {
      type: Schema.Types.ObjectId,
      ref: "Vehicle",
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

export const ParkingSpot: Model<IParkingSpot> = mongoose.model<IParkingSpot>(
  "ParkingSpot",
  ParkingSpotSchema
);
