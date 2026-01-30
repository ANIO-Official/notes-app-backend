const express = require('express')
const router = express.Router()
const notesController = require('../../controllers/noteController')

// Seed Route | Alternative to Postman?
// What is seeding? Be able to quickly delete data 
// and send new data.
router.get('/seed', notesController.seedNotes)

router.post('/', notesController.createNote)
router.get('/', notesController.getNotes)
router.get('/:noteId', notesController.getOneNote)
router.put('/:noteId', notesController.updateNote)
router.delete('/:noteId', notesController.deleteNote)


module.exports = router