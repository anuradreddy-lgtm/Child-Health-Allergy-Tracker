const mongoose = require('mongoose');

const childSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        required: true,
    },
    bloodGroup: {
        type: String,
        required: true,
    },
    allergies: {
        type: [String],
        default: [],
    },
    medicines: {
        type: [String],
        default: [],
    },
    doctorName: {
        type: String,
    },
    doctorPhone: {
        type: String,
    },
    emergencyContact: {
        type: String,
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('Child', childSchema);
