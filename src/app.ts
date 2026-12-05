import express from "express";
import { errorHandler, logger, notFound } from "./middlewares/index.js";
import routes from "./routes/index.js";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
