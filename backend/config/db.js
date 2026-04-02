const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    // Memanggil alamat IP Ubuntu dari file .env
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ Database KCHATAPP Terhubung di: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Gagal konek ke Database: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;