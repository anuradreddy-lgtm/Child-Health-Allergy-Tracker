const HealthRemark = require('../models/HealthRemark');

const getRemarksByChildId = async (req, res) => {
    try {
        const remarks = await HealthRemark.find({ childId: req.params.childId }).sort({ date: -1 });
        res.json(remarks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addRemark = async (req, res) => {
    try {
        const { childId, remark, date } = req.body;
        
        const healthRemark = new HealthRemark({
            childId,
            remark,
            date: date || Date.now()
        });
        
        const createdRemark = await healthRemark.save();
        res.status(201).json(createdRemark);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getRemarksByChildId, addRemark };
