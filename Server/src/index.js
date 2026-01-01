import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/dbconnection.js";

dotenv.config();
const env = process.env.NODE_ENV;
const dburl = process.env.MONGO_URI;

function started() {
  connectDB(dburl);

  app.listen(env, () => console.log(`Server started on port ${env}`));
}

started();
