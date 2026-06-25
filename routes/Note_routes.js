const {createNote,getNote,getSingleNote,updateNote,deleteNote} = require("../controllers/NoteApp")

const express = require("express")
const router = express.Router()

router.get('/',getNote)
router.post('/',createNote)
router.get('/:id',getSingleNote)
router.put('/:id',updateNote)
router.delete('/:id',deleteNote)

module.exports = router