import moongoose from "mongoose";
export const connectDB = async () => {
    try{
        await moongoose.connect(process.env.MONGO_URI)
        .then(() =>{
            console.log("MongoDB connected successfully");
        })
    }catch(error){
        console.error("Error connecting to MongoDB:", error);
    }
}