const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const CarWash = require('../models/CarWash');

// @route   GET api/reports/summary
// @desc    Get a summary of key business metrics
// @access  Private (Super Admin)
router.get('/summary', auth('superadmin'), async (req, res) => {
    try {
        const totalRevenue = await CarWash.aggregate([
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const totalWashes = await CarWash.countDocuments();

        const servicePopularity = await CarWash.aggregate([
            { $group: { _id: '$service_type', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        const employeePerformance = await CarWash.aggregate([
            { $group: { _id: '$worker', totalWashes: { $sum: 1 }, totalEarnings: { $sum: '$amount' } } },
            { $sort: { totalWashes: -1 } },
            { $limit: 5 }
        ]);

        res.json({
            totalRevenue: totalRevenue[0]?.total || 0,
            totalWashes,
            servicePopularity,
            employeePerformance
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
