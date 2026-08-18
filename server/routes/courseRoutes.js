const express = require('express');
const router = express.Router();
const { getCourses, getCourseById, seedCourses } = require('../controllers/courseController');

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/seed', seedCourses);

module.exports = router;
