// ================================================================
// *    Information
// ================================================================
// #region

// Author:      Michael Woodyard
// Email:       mwoodyard2025@my.fit.edu | michaelwdev@outlook.com
// Description: Entry point for the Express server, middleware, and API routes.

// #endregion
// ! -- Information -----------------------------------------------



// ================================================================
// *    Imports
// ================================================================
// #region

// Imports dotenv module and loads .env file contents into process.env
require('dotenv').config();

const express     = require('express');
const session     = require('express-session');
const path        = require('path');
const compression = require("compression");

// #endregion
// ! == Imports ===================================================



// ================================================================
// *    Global Variables
// ================================================================
// #region

const app             = express();
const port            = process.env.PORT || 3000;
const publicDirectory = path.join(__dirname, '..', 'public');

// #endregion
// ! == Global Variables ==========================================



// ================================================================
// *    Middleware
// ================================================================
// #region

// Compresses client-server communications
app.use(compression());

// Parses incoming JSON requests for API routes (projects/auth/contact)
app.use(express.json());

// Locked cookie for POST /api/projects and DELETE /api/projects/:id
app.use(session({
	// Secret key used to sign the cookie
	secret: process.env.SESSION_SECRET,

	// Do not re-save the session if nothing changed
	resave: false,

	// Do not create empty locked cookies for random visitors who aren't logged in
	saveUninitialized: false,

	// Prevents the frontend JS from reading the cookie
	cookie: { httpOnly: true }
}));

// Serves the static website files from public/
app.use(express.static(publicDirectory));

// #endregion
// ! ==== Middleware ==============================================



// ================================================================
// *    Routes
// ================================================================
// #region

// --------------------------------
// *  Pages
// --------------------------------

app.get('/', (request, response) => {
	response.sendFile(path.join(publicDirectory, 'index.html'));
});

// ! -- Pages ---------------------


// --------------------------------
// *  API Routes
// --------------------------------

// /api/contact
const contactRoutes = require('./routes/contact');
app.use('/api/contact', contactRoutes);

// /api/auth
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// /api/projects
const projectsRoutes = require('./routes/projects');
app.use('/api/projects', projectsRoutes);

// ! -- API Routes ----------------

// #endregion
// ! ==== Routes ==================================================



// ================================================================
// *    Start Server
// ================================================================
// #region

// Listen for connections, then print the port
app.listen(port, () => {
	console.log(`The server is running on http://localhost:${port}`);
});

// #endregion
// ! ==== Start Server ============================================