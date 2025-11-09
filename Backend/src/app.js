import express from "express"
import cookieParser from "cookie-parser"
import { connectdb } from "../config/db.js";
import cors from "cors"
import userRoutes from "../routes/user.routes.js"
import dotenv from "dotenv";


const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());

app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("Server is working");

});

//Routes
app.use('/api/users', userRoutes)

const startserver = async () => {
    try {
        connectdb();
        app.listen(3000, "0.0.0.0", () => {    // ✅ Important: allow LAN connections
            console.log(`Server running on http://192.168.1.5:${3000}`);
        });
    } catch (error) {
        console.log("Error in Starting Server");
    }
}

startserver();

export default app;
