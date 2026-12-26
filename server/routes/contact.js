// ================================================================
// *    Information
// ================================================================
// #region

// Author:      Michael Woodyard
// Email:       mwoodyard2025@my.fit.edu | michaelwdev@outlook.com
// Description: Handles the contact form.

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

router.post('/', async (request, response) => {
	// Destructure name, email, and message from request.body
	const { name, email, message } = request.body;

	// Validate name, email, message
	if (!name || !email || !message) {
		return response.status(400).json({ error: 'All fields are required.' });
	}

	// Check webhook URL
	const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

	if (!webhookUrl) {
		return response.status(500).json({ error: 'Webhook URL required.' })
	}

	// Send to Discord
	try {
		const webhookResponse = await fetch(webhookUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ content: `**Name:** ${name}\n**Email:** ${email}\n**Message:**\n${message}` })
		});

		if (!webhookResponse.ok) {
			return response.status(502).json({ error: 'Failed to send message to Discord.' });
		}
	}
	
	catch (error) {
		console.error('Contact webhook error: ', error);

		return response.status(500).json({ error: 'Failed to send message.' });
	}

	// Return 200 success JSON
	return response.status(200).json({
		success: true,
		message: 'Message sent!'
	});
});

// #endregion
// ! ==== Router ==================================================



// ================================================================
// *    Module Export
// ================================================================
// #region

module.exports = router;

// #endregion
// ! == Module Export =============================================