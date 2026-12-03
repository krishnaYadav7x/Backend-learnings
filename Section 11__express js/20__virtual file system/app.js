import express from "express";
import cors from 'cors'
import fileRoutes from "./routes/fileRoutes.js";
import directoryRoutes from './routes/directoryRoutes.js'
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import checkAuth from "./auth.js";


const app = express();
const PORT = 3000;

app.use(cookieParser())

app.use(
  cors({
    credentials: true,
    origin: "http://10.253.238.185:5173",
  }),
);
app.use(express.json());

app.use("/directory",checkAuth, directoryRoutes);
app.use("/file", checkAuth, fileRoutes);
app.use("/user", userRoutes);


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
