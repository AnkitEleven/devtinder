const mongoose = require('mongoose');

const connectDB = async () => {
  try {
   await mongoose.connect('mongodb://singhrina1839_db_user:4O6WKdPItnzRRDOl@ac-aqlbiky-shard-00-00.offvbbq.mongodb.net:27017,ac-aqlbiky-shard-00-01.offvbbq.mongodb.net:27017,ac-aqlbiky-shard-00-02.offvbbq.mongodb.net:27017/devtinder?ssl=true&authSource=admin&retryWrites=true&w=majority');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};


module.exports = connectDB;

