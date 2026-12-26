// ================================================================
// *    Information
// ================================================================
// #region

// Author:      Michael Woodyard
// Email:       mwoodyard2025@my.fit.edu | michaelwdev@outlook.com
// Description: Manages portfolio projects stored in data/projects.json.

// #endregion
// ! -- Information -----------------------------------------------



// ================================================================
// *    Imports
// ================================================================
// #region

const express = require('express');
const path    = require('path');
const router  = express.Router();

// Node.js file system
const fs = require('fs/promises');

// Middleware
const requireAuth = require('../middleware/requireAuth');

// Path to JSON file
const dataPath = path.join(__dirname, '..', '..', 'data', 'projects.json');

// #endregion
// ! == Imports ===================================================



// ================================================================
// *    Router
// ================================================================
// #region

// --------------------------------
// *  GET / (Public, anyone can view projects)
// --------------------------------

router.get('/', async (request, response) => {
	try {
		const rawData  = await fs.readFile(dataPath, 'utf8');
		const projects = JSON.parse(rawData);

		return response.status(200).json(projects);
	} catch (error) {
		return response.status(500).json({ error: 'Unable to read projects.' });
	}
});

// ! -- GET / ---------------------



// --------------------------------
// *  POST / (Protected, admin only)
// --------------------------------

router.post('/', requireAuth, async (request, response) => {
	try {
		// Read current array from projects.json
		const rawData  = await fs.readFile(dataPath, 'utf8');
		const projects = JSON.parse(rawData);
		
		// New project object, using the data from request.body
		const newProject = {
			id:          Date.now(),
			title:       request.body.title || '',
			description: request.body.description || '',
			techStack:   request.body.techStack || '',
			liveUrl:     request.body.liveUrl || '',
			githubUrl:   request.body.githubUrl || '',
			image:       request.body.image || ''
		};

		// Push the new project onto the projects list
		projects.push(newProject);

		// Save the updated list back to the file
		await fs.writeFile(dataPath, JSON.stringify(projects, null, 2));

		return response.status(201).json(newProject);

	} catch (error) {
		return response.status(500).json({ error: 'Unable to save project.' });
	}
});

// ! -- POST / --------------------



// --------------------------------
// *  DELETE /:id (Protected, admin only)
// --------------------------------

router.delete('/:id', requireAuth, async (request, response) => {
	try {
		// Read current array from projects.json
		const rawData  = await fs.readFile(dataPath, 'utf8');
		const projects = JSON.parse(rawData);

		const projectId = Number(request.params.id);

		// Keep every project whose ID doesn't match the ID in the URL
		const updatedProjects = projects.filter((project) => {
			return project.id !== projectId
		});

		// Save the updated list back to the file
		await fs.writeFile(dataPath, JSON.stringify(updatedProjects, null, 2));

		return response.status(200).json({ success: true });

	} catch (error) {
		return response.status(500).json({ error: 'Unable to delete project.' })
	}

});

// ! -- DELETE /:id ---------------

// #endregion
// ! ==== Router ==================================================



// ================================================================
// *    Export
// ================================================================
// #region

module.exports = router;

// #endregion
// ! == Export ====================================================