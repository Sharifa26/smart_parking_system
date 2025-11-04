import mongoose, {
  Schema,
  Document,
  Model,
  type HydratedDocument,
} from "mongoose";

export enum VehicleType {
  CAR = "car",
  BIKE = "bike",
  TRUCK = "bus",
}

export interface IVehicle {
  numberPlate: string;
  type: VehicleType;
  ownerName?: string;
  entryTime: Date;
  exitTime?: Date;
}

export type VehicleDocument = HydratedDocument<IVehicle>;

const VehicleSchema = new Schema<IVehicle>(
  {
    numberPlate: { type: String, required: true },
    type: { type: String, enum: Object.values(VehicleType), required: true },
    ownerName: { type: String },
    entryTime: { type: Date, default: Date.now },
    exitTime: { type: Date },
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

export const Vehicle: Model<IVehicle> = mongoose.model<IVehicle>(
  "Vehicle",
  VehicleSchema
);
