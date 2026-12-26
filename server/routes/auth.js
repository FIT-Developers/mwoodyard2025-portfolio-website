// ================================================================
// *    Information
// ================================================================
// #region

// Author:      Michael Woodyard
// Email:       mwoodyard2025@my.fit.edu | michaelwdev@outlook.com
// Description: Handles logging in/out and checking if currently logged into the admin dashboard.

// #endregion
// ! -- Information -----------------------------------------------



// ================================================================
// *    Global Variables
// ================================================================
// #region

const express = require('express');
const router  = express.Router();

// #endregion
// ! == Global Variables ==========================================



// ================================================================
// *    Router
// ================================================================
// #region

// --------------------------------
// *  POST /login
// --------------------------------

router.post('/login', (request, response) => {
	// Destructure password from req.body
	const { password } = request.body;

	// Validate password
	if (!password) {
		return response.status(400).json({ error: 'Password missing.' });
	}

	// Compare against admin password
	if (password === process.env.ADMIN_PASSWORD) {
		// Passwords match, login
		request.session.isAdmin = true;
		return response.status(200).json({ success: true });
	} else {
		// Passwords do not match
		return response.status(401).json({ error: 'Invalid password.' });
	}
});

// ! -- POST /login ---------------



// --------------------------------
// *  POST /logout
// --------------------------------

router.post('/logout', (request, response) => {
	// Destroy the session
	request.session.destroy((error) => {
		// Logout failed
		if (error) {
			return response.status(500).json({ error: 'Logout failed.' });
		}

		// Logout successful
		response.clearCookie('connect.sid');
		return response.status(200).json({ success: true });
	});
});

// ! -- POST /logout --------------



// --------------------------------
// *  GET /status
// --------------------------------

router.get('/status', (request, response) => {
	// Tell frontend whether to show the login form or admin dashboard
	return response.status(200).json({ isAdmin: Boolean(request.session && request.session.isAdmin) });
});

// ! -- GET /status ---------------

// #endregion
// ! ==== Router ==================================================



// ================================================================
// *    Module Export
// ================================================================
// #region

module.exports = router;

// #endregion
// ! == Module Export =============================================