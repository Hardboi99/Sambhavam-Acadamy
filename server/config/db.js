const mongoose = require('mongoose');

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        console.error('[SAMBHAVAM DB ERROR] MONGO_URI is not configured. Database features are unavailable.');
        return;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[SAMBHAVAM DB] MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[SAMBHAVAM DB ERROR] Connection failed: ${error.message}`);
        // Fallback gracefully so server runs even during offline test
    }
};

module.exports = connectDB;
