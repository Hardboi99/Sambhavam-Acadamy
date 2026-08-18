const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc Get all courses
// @route GET /api/courses
exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.find({ isPublished: true });
        res.json({ success: true, count: courses.length, data: courses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc Get single course by ID or slug
// @route GET /api/courses/:id
exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        res.json({ success: true, data: course });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc Seed initial SAMBHAVAM courses
// @route POST /api/courses/seed
exports.seedCourses = async (req, res) => {
    try {
        await Course.deleteMany({});

        const sampleCourses = [
            {
                title: 'AI & Machine Learning Masterclass',
                slug: 'ai-ml-masterclass',
                description: 'A comprehensive, beginner-to-advanced pathway into Generative AI, Python for Data Science, and Machine Learning algorithms.',
                category: 'Future Skills',
                instructor: { name: 'Dr. A. Sharma', bio: 'AI Researcher & Faculty' },
                price: 0,
                modules: [
                    {
                        title: 'Module 1: Introduction to AI & Python Basics',
                        lessons: [
                            { title: 'Lesson 1.1: Setting up Python Environment', isFreePreview: true },
                            { title: 'Lesson 1.2: Variables & Control Flow', isFreePreview: false }
                        ]
                    }
                ]
            },
            {
                title: 'Full-Stack Web Development',
                slug: 'fullstack-web-dev',
                description: 'Build modern responsive web applications using HTML5, CSS3, Vanilla JS, Node.js, and MongoDB.',
                category: 'Engineering & Technology',
                instructor: { name: 'Prof. R. Patel', bio: 'Senior Software Architect' },
                price: 0,
                modules: [
                    {
                        title: 'Module 1: HTML5 & Modern CSS Systems',
                        lessons: [
                            { title: 'Lesson 1.1: HTML5 Semantic Elements', isFreePreview: true }
                        ]
                    }
                ]
            },
            {
                title: 'UPSC General Studies & Governance',
                slug: 'upsc-general-studies',
                description: 'Comprehensive general studies, ethics, polity, and governance preparation for public service candidates.',
                category: 'Civil Services',
                instructor: { name: 'K. V. Rao', bio: 'Former Administrative Officer' },
                price: 0,
                modules: [
                    {
                        title: 'Module 1: Indian Constitution & Governance',
                        lessons: [
                            { title: 'Lesson 1.1: Preamble & Fundamental Rights', isFreePreview: true }
                        ]
                    }
                ]
            }
        ];

        const created = await Course.insertMany(sampleCourses);
        res.json({ success: true, message: 'Courses seeded successfully', count: created.length });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
