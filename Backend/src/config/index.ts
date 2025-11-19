import dotenv from "dotenv";
dotenv.config();

export default  {
  mongoUri: process.env.MONGO_URI ||null,
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || "development"
};
