
import mongoose from "mongoose"

const mongodbUrl = process.env.MONGODB_CONNECTION_STRING

if(!mongodbUrl){
    throw new Error("Database Connection Error")
}

let cached = global.mongoose
if(!cached){
    cached = global.mongoose={conn:null , promise:null}
}
const connectDb= async() =>{
    if(cached.conn) {
        return cached.conn
    }
    if(!cached.promise) {
        cached.promise= mongoose.connect(mongodbUrl).then((conn) =>conn.connection)
    }
    try {
        const conn = await cached.promise
        return conn
    } catch (error) {
        console.log(error)
        throw error
    }
}

export default connectDb