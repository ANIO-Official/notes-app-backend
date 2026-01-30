const Note = require('../models/Note')

async function seedNotes(req, res) {
    try{
        await Note.deleteMany({}) //reset collection
        await Note.create(
            {
                title: "Title 1",
                body: "Body 1"
            },
            {
                title: "Title 2",
                body: "Body 2"
            },
            {
                title: "Title 3",
                body: "Body 3"
            }
        )
        res.status(201).json({message: "Database seeded."})
    }catch(error){
        console.error(error)
        res.status(400).json({error: error.message})
    }
}

//POST
async function createNote(req,res){
    try{
        const createdNote = await Note.create(req.body)
        res.status(201).json({message: 'Succesfully created note.' , data: createdNote})

    }catch(error){
        console.error(error)
        res.status(400).json({error: error.message})
    }
}

//GET
async function getNotes (req, res){
    try{
        const note = await Note.find()
        res.status(200).json({message: 'Successfully obtained all notes.', data: note})
    }catch(error){
        console.error(error)
        res.status(400).json({message: 'Could not find notes.'})
    }
}

async function getOneNote (req, res){
    try{
        const note = await Note.findById(req.params.noteId)
        res.status(200).json({message: 'Successfully obtained note.', data: note})
    }catch(error){
        console.error(error)
        res.status(404).json({message: 'Could not find note of matching ID.'})
    }
}

//UPDATE
async function updateNote(req,res){
    try{
        const updatedNote = await Note.findByIdAndUpdate(req.params.noteId, req.body,  { new: true })
        res.status(200).json({message: 'Note updated successfully.', data: updatedNote})

    }catch(error){
        console.error(error)
        res.status(400).json({error: error.message})
    }
}



//DELETE
async function deleteNote(req,res){
    try{
        const deletedNote = await Note.findByIdAndDelete(req.params.noteId)
        res.status(200).json({message: 'Note deleted successfully', data: deletedNote})

    }catch(error){
        console.error(error)
        res.status(400).json({error: error.message})
    }
}



module.exports = {
    seedNotes,
    createNote,
    getNotes,
    getOneNote,
    updateNote,
    deleteNote
}