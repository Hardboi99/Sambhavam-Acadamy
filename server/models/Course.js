const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
    title: { type: String, required: true },
    videoUrl: { type: String, default: '' },
    content: { type: String, default: '' },
    duration: { type: String, default: '15 mins' },
    isFreePreview: { type: Boolean, default: false }
});

const moduleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Course title is required'],
        trim: true
    },
    slug: { type: String, lowercase: true, unique: true },
    description: { type: String, required: true },
    category: {
        type: String,
        required: true,
        enum: ['Future Skills', 'Civil Services', 'Engineering & Technology', 'Medical & Health', 'Climate Action', 'Livelihoods']
    },
    instructor: {
        name: { type: String, default: 'SAMBHAVAM Expert Faculty' },
        bio: { type: String, default: 'Industry Practitioner & Educator' }
    },
    price: { type: Number, default: 0 }, // 0 = Free/Scholarship
    isPublished: { type: Boolean, default: true },
    modules: [moduleSchema],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', courseSchema);
