import mongoose from "mongoose";
import config from "./index";
import logger from "../utils/logger";

export const connectDB = async () => {
  try {
    if(!config.mongoUri) {
      console.log('no mongo url')
      throw new Error('NO mongo Url')
    }
     const uri:string = config.mongoUri;
    await mongoose.connect(uri);
    logger.info("MongoDB connected");
   } catch (err) {
    logger.error("MongoDB connection error", err as Error);
    throw err;
  }
};
