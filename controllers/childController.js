const Child = require('../models/Child');

const getChildren = async (req, res) => {
    try {
        const children = await Child.find({});
        res.json(children);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getChildById = async (req, res) => {
    try {
        const child = await Child.findById(req.params.id);
        if (child) {
            res.json(child);
        } else {
            res.status(404).json({ message: 'Child not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addChild = async (req, res) => {
    try {
        const { name, age, bloodGroup, allergies, medicines, doctorName, doctorPhone, emergencyContact } = req.body;
        
        const child = new Child({
            name,
            age,
            bloodGroup,
            allergies,
            medicines,
            doctorName,
            doctorPhone,
            emergencyContact
        });
        
        const createdChild = await child.save();
        res.status(201).json(createdChild);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateChild = async (req, res) => {
    try {
        const child = await Child.findById(req.params.id);
        
        if (child) {
            child.name = req.body.name || child.name;
            child.age = req.body.age || child.age;
            child.bloodGroup = req.body.bloodGroup || child.bloodGroup;
            child.allergies = req.body.allergies || child.allergies;
            child.medicines = req.body.medicines || child.medicines;
            child.doctorName = req.body.doctorName || child.doctorName;
            child.doctorPhone = req.body.doctorPhone || child.doctorPhone;
            child.emergencyContact = req.body.emergencyContact || child.emergencyContact;
            
            const updatedChild = await child.save();
            res.json(updatedChild);
        } else {
            res.status(404).json({ message: 'Child not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteChild = async (req, res) => {
    try {
        const child = await Child.findById(req.params.id);
        
        if (child) {
            await child.deleteOne();
            res.json({ message: 'Child removed' });
        } else {
            res.status(404).json({ message: 'Child not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getChildren, getChildById, addChild, updateChild, deleteChild };
