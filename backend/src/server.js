import connectDB from "./db/db.js";
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config({
    path: "./src/.env",
});

connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server Running On Port : ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error While Connecting DB.");
  });
