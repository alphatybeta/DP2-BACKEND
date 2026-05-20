import Note from "../models/noteModel.js";


// CREATE
export const createNote = async (req,res)=>{

try{

const note = await Note.create({

title:req.body.title,

image:req.file.path

});

res.status(201).json(note);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};


// GET ALL
export const getAllNotes = async(req,res)=>{

try{

const notes=await Note.find();

res.status(200).json(notes);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};


// GET SINGLE
export const getNoteById = async(req,res)=>{

try{

const note=await Note.findById(req.params.id);

if(!note){

return res.status(404).json({
message:"Note not found"
});

}

res.status(200).json(note);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};


// UPDATE
export const updateNote=async(req,res)=>{

try{

const updatedData={

title:req.body.title

};

if(req.file){

updatedData.image=req.file.path;

}

const note=await Note.findByIdAndUpdate(
req.params.id,
updatedData,
{new:true}
);

res.status(200).json(note);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};


// DELETE
export const deleteNote=async(req,res)=>{

try{

await Note.findByIdAndDelete(
req.params.id
);

res.status(200).json({
message:"Deleted"
});

}

catch(error){

res.status(500).json({
message:error.message
});

}

};