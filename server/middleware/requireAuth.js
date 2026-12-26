// ================================================================
// *    Information
// ================================================================
// #region

// Author:      Michael Woodyard
// Email:       mwoodyard2025@my.fit.edu | michaelwdev@outlook.com
// Description: Handles requiring authentication.

// #endregion
// ! -- Information -----------------------------------------------



// ================================================================
// *    Bouncer (Adding/Deleting Projects)
// ================================================================
// #region

function requireAuth(request, response, next) {
	if (request.session && request.session.isAdmin) {
		return next();
	}

	return response.status(401).json({ error: 'Unauthorized' });
}

// #endregion
// ! ==== Bouncer =================================================



// ================================================================
// *    Module Export
// ================================================================
// #region

module.exports = requireAuth;

// #endregion
// ! == Module Export =============================================