import mongoose from "mongoose";

export async function connect() {
    console.log("Connecting to MongoDB...");
    try {
        // console.log("Connecting to MongoDB...");

        mongoose.connect(process.env.MONGO_URL!);
        const connection = mongoose.connection;
        connection.on('connected', () => {
            console.log("MongoDb conected successfully");

        })
        connection.on("error", (err) => {
            console.log("MongoDb connection error.please make sure MongoDB is running. " + err);
            process.exit();
        })
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
}