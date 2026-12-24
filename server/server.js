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
// *    Variables
// ================================================================
// #region

require('dotenv').config();

const express     = require('express');
const path        = require('path');
const compression = require("compression");

const app             = express();
const port            = process.env.PORT || 3000;
const publicDirectory = path.join(__dirname, '..', 'public');

// #endregion
// ! == Variables =================================================



// ================================================================
// *    Middleware
// ================================================================
// #region

// Compress client-server communications
app.use(compression());

// Parse incoming JSON requests for API routes (projects/auth/contact)
app.use(express.json());

// Serve the static website files from public/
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

app.get('/', (req, res) => {
	res.sendFile(path.join(publicDirectory, 'index.html'));
});

// ! -- Pages ---------------------


// --------------------------------
// *  API Routes
// --------------------------------

// TODO: Mount /api/contact, /api/auth, and /api/projects routes here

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