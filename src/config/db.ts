import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://dd4820783:7qQ8hIWzKUHKSBzu@cluster0.xtxn2wj.mongodb.net/QLTV?retryWrites=true&w=majority&appName=Cluster0';

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
}; 