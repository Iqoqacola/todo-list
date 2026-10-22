const express = require('express');
const { loginUser, registerUser, logoutUser, verifyUser, updateProfile, updatePassword } = require('../controllers/authController.js');
const auth = require('../middleware/auth.js');

const router = express.Router();

//Verify Route 
router.get('/me', auth, verifyUser);

// Settings Routes
router.put('/me', auth, updateProfile);
router.put('/me/password', auth, updatePassword);

//Login Route
router.post('/signin', loginUser)

// Register Route 
router.post('/signup', registerUser)

// Logout Route
router.post('/signout', logoutUser)

module.exports = router;