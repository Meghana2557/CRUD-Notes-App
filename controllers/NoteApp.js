const Note = require("../models/Note")

const createNote = async(req,res)=>{
    try{

    const note = await Note.create(req.body)
    res.status(201).json(note)
    }
    catch(err){
        return res.status(400).json({message:err.message})
    }
}

const getNote = async(req,res)=>{
    try{
    const notes = await Note.find({})
    if(notes.length === 0){
        return res.status(404).json({message:"no notes found"})
    }
    res.status(200).json(notes)
}
catch(err){
    res.status(500).json({message:err.message})
}
}

const getSingleNote = async(req,res)=>{
    try{
        const {id} = req.params
        const notes = await Note.findById(id)
        if(!notes){
        return res.status(404).json({message:"no notes found"})
    }
        res.status(200).json(notes)
}
    
    catch(err){
    res.status(500).json({message:err.message})
}
}

const updateNote = async(req,res)=>{
    try{
        const {id} = req.params
        const updatedNote = await Note.findByIdAndUpdate(id,req.body,{new:true,runValidators:true})
        if(!updatedNote){
            return res.status(404).json({message:"No nores found to update"})
        }
        res.status(200).json(updatedNote)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

const deleteNote = async(req,res)=>{
    try{

 const {id} = req.params
        const delete_note = await Note.findByIdAndDelete(id)
        if(!delete_note){
            return res.status(404).json({message:"No notes found to delete"})
        }
        res.status(200).json(delete_note)
    }

      catch(error){
        res.status(500).json({message:error.message})
    }
}

module.exports = {
    createNote,
    getNote,
    getSingleNote,
    updateNote,
    deleteNote
}