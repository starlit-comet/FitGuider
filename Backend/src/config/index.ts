import dotenv from "dotenv";
dotenv.config();

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
}
if (!process.env.JWT_EXPIRES_IN) {
    throw new Error("JWT_EXPIRES_IN is missing in environment variables");
}


export default  {
  mongoUri: process.env.MONGO_URI ||null,
  port: process.env.PORT || 4000,
  // nodeEnv: process.env.NODE_ENV || "development"
  jwtSecret:process.env.JWT_SECRET || "Default_JWT_Secret" as string,
  jwtExpiresIn:process.env.JWT_EXPIRES_IN || 60*60*100 as number
};
