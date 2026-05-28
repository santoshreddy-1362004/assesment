import mongoose from "mongoose";
import { config } from "./config.js";

mongoose.set("strictQuery", true);

export async function connectMongo() {
  await mongoose.connect(config.mongoUri);
}
