const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const CarWash = require('./models/CarWash');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const users = [
    {
        full_name: 'Super Admin',
        username: 'superadmin',
        password: 'password123',
        role: 'superadmin'
    },
    {
        full_name: 'Admin User',
        username: 'admin',
        password: 'password123',
        role: 'admin'
    },
    {
        full_name: 'John Washer',
        username: 'john_washer',
        password: 'password123',
        role: 'washer'
    },
    {
        full_name: 'Jane Cashier',
        username: 'jane_cashier',
        password: 'password123',
        role: 'cashier'
    }
];

const importData = async () => {
    try {
        await User.deleteMany();
        await CarWash.deleteMany();

        await User.insertMany(users);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await User.deleteMany();
        await CarWash.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
