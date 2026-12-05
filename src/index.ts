import app from "./app.js";
import { env } from "./config/env.js";
import { sequelize } from "./config/db.js";

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established");
  } catch (error) {
    console.error("Unable to connect to the database:", (error as Error).message);
  }

  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
  });
};

start();
