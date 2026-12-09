
const MongoClient = require('mongodb').MongoClient;

const url = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const dbName = 'QuanlyCV';

let db;
let client;

const connectDB = async () => {
    try {
        client = await MongoClient.connect(url);
        db = client.db(dbName);
        console.log('Connected to MongoDB!');
    } catch (error) {
        console.log(error);
        throw error;
    }
};

const getDB = () => db;

module.exports = { connectDB, getDB };
