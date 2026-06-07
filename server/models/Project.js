const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: false // Optional, can use placeholder if missing
    },
    technologies: {
        type: [String],
        default: []
    },
    demoLink: {
        type: String,
        required: false
    },
    repoLink: {
        type: String,
        required: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
