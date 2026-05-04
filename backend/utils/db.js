import mongoose from 'mongoose';

const mongoDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongodb connected successfully");
    }catch(error){
        console.log("mongodb connection failed");

    }
}
export default mongoDB;