const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const CarWash = require('../models/CarWash');
const User = require('../models/User');

// @route   POST api/washes
// @desc    Log a new car wash
// @access  Private (Admin, Super Admin)
router.post('/', auth(['admin', 'superadmin']), async (req, res) => {
    const { service_type, car_size, number_plate, worker } = req.body;

    // Basic pricing - can be expanded later
    const prices = {
        'Small': { 'Basic': 10, 'Premium': 15, 'Interior': 20 },
        'Medium': { 'Basic': 12, 'Premium': 18, 'Interior': 25 },
        'Large': { 'Basic': 15, 'Premium': 22, 'Interior': 30 },
        'SUV': { 'Basic': 18, 'Premium': 25, 'Interior': 35 },
    };

    const amount = prices[car_size]?.[service_type];

    if (!amount) {
        return res.status(400).json({ msg: 'Invalid service type or car size' });
    }

    try {
        const adminUser = await User.findById(req.user.id);

        const newWash = new CarWash({
            service_type,
            car_size,
            amount,
            number_plate,
            worker,
            admin: adminUser.full_name
        });

        const wash = await newWash.save();
        res.json(wash);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/washes
// @desc    Get car washes based on user role and filters
// @access  Private
router.get('/', auth(), async (req, res) => {
    try {
        const { role, id } = req.user;
        const { employee, startDate, endDate, carSize } = req.query;

        let query = {};

        if (role === 'superadmin' || role === 'admin') {
            // Admins can filter by employee, date range, or car size
            if (employee) query.worker = employee;
            if (carSize) query.car_size = carSize;
            if (startDate || endDate) {
                query.timestamp = {};
                if (startDate) query.timestamp.$gte = new Date(startDate);
                if (endDate) query.timestamp.$lte = new Date(endDate);
            }
        } else {
            // Employees can only see their own washes
            const currentUser = await User.findById(id);
            query.worker = currentUser.full_name;
        }

        const washes = await CarWash.find(query).sort({ timestamp: -1 });
        res.json(washes);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
