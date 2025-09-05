import mongoose, { connect } from "mongoose";    

const connectDB = async () => {
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log('Database Connected')
    })
    .catch((err)=>{
        console.log('error occured on database connection',err)
    })
}

export default connectDB;