const {createNote,getNote,getSingleNote,updateNote,deleteNote} = require("../controllers/NoteApp")
const {protect} = require("../middleware/userMiddleware")

const express = require("express")
const router = express.Router()

router.get('/',protect,getNote)
router.post('/',protect,createNote)
router.get('/:id',protect,getSingleNote)
router.put('/:id',protect,updateNote)
router.delete('/:id',protect,deleteNote)

module.exports = router