import express from "express";
import cors from 'cors'
import fileRoutes from "./routes/fileRoutes.js";
import directoryRoutes from './routes/directoryRoutes.js'


const app = express();
const PORT = 3000;

app.use(cors())
app.use(express.json());

app.use("/directory", directoryRoutes);
app.use("/file", fileRoutes);


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
