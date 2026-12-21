import mongoose from "mongoose"

export async function connectDB() {
    const mongodbUri = process.env.MONGODB_URI;

    if (!mongodbUri) {
        console.error("MONGODB_URI is not defined in environment variables.")
        process.exit(1)
    }

    try {
        mongoose.connection.on('connected', () => {
            console.log("MongoDB connected")
        })

        await mongoose.connect(mongodbUri)
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error?.message || error)
        process.exit(1)
    }
}