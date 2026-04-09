import mongoose  from "mongoose";

export const connectDb = async () =>{
    await mongoose.connect('mongodb+srv://Disherfood:disherfood2025@cluster0.avmimen.mongodb.net/disherfood ').then(()=>console.log("Db Connect"));

}