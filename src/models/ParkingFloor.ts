import mongoose, {
  Schema,
  Model,
  type HydratedDocument,
  Types,
} from "mongoose";

export interface IParkingFloor {
  floorNumber: number;
  spots: Types.ObjectId[];
}

export type ParkingFloorDocument = HydratedDocument<IParkingFloor>;

const ParkingFloorSchema = new Schema<IParkingFloor>(
  {
    floorNumber: {
      type: Number,
      required: true,
    },
    spots: [
      {
        type: Schema.Types.ObjectId,
        ref: "ParkingSpot",
        required: true,
      },
    ],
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

export const ParkingFloor: Model<IParkingFloor> = mongoose.model<IParkingFloor>(
  "ParkingFloor",
  ParkingFloorSchema
);
