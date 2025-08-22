const mongoose = require('mongoose');

const CarWashSchema = new mongoose.Schema({
    service_type: {
        type: String,
        enum: ["Basic", "Premium", "Interior"],
        required: true
    },
    car_size: {
        type: String,
        enum: ["Small", "Medium", "Large", "SUV"],
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    number_plate: {
        type: String,
        required: true,
        index: true
    },
    worker: {
        type: String,
        required: true,
        index: true
    },
    admin: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
});

module.exports = mongoose.model('CarWash', CarWashSchema);
