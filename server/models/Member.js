const mongoose = require('mongoose');

const memberSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        // email is optional as we don't have auth, but good to have field
    },
    groupId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Group',
        required: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Member', memberSchema);
