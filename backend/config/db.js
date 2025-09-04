import mongoose from "mongoose";

export const  connectDB = async () =>{
    await mongoose.connect('mongodb+srv://Neha:9356512809@cluster0.ymna316.mongodb.net/food-del').then(()=>console.log("DB Connected"))
}

