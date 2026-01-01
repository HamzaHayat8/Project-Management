import mongoose from "mongoose";

const connectDB = async (dburl) => {
  try {
    const conn = await mongoose.connect(dburl, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    });
    console.log(`MongoDB connected Successfully : ${conn.connection.host}`);
    return {
      success: true,
    };
  } catch (error) {
    console.log(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
