import express from "express";
import routes from "./routes/index";
import { errorHandler } from "./middlewares/error.middleware";
import logger from "./utils/logger";

const app = express();

app.use(express.json());
app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

app.use("/api", routes);

app.use(errorHandler);

export default app;
