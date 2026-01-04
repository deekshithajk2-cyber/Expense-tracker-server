import mongoose from "mongoose";
//const MONGO_URI = "mongodb://localhost:27017/expressCrud";
const MONGO_URI = "mongodb+srv://Deekshi_mogaveer:1999@cluster0.2nsbaiy.mongodb.net/expressCrud";
const connectDb = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDb connected!")
    } catch (error) {
        console.log(error);
    }
};

export default connectDb;