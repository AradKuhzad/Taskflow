import { db } from "../Database/database.js";
import express from "express";
const app = express();
app.use(express.json());



            res.status(201).json({
                message: "Created.",
                task: task
            })
});


app.listen(3000, () => {
    console.log("app is running on port 3000");
});