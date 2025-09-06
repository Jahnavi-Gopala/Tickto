import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log('Mongoose connected to db');
        });
        await mongoose.connect(`${process.env.MONGODB_URI}/tickto`);
        console.log(`MongoDB Connected:${mongoose.connection.host}`);
    } catch (error) {
        console.log(error);
    }
}

export default connectDB;