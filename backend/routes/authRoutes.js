const express = require('express');
const router  = express.Router();

const { signup, login, getProfile, updateProfile } = require('../controllers/authController');
const upload  = require('../middleware/uploadMiddleware');
const protect = require('../middleware/authMiddleware');

router.post('/signup',  upload.single('profilePic'), signup);     // profilePic is optional
router.post('/login',   login);
router.get('/profile',  protect, getProfile);
router.put('/profile',  protect, upload.single('profilePic'), updateProfile);

module.exports = router;
