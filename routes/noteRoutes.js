import express from "express";

import {
createNote,
getAllNotes,
getNoteById,
updateNote,
deleteNote
}
from "../controllers/noteController.js";

import upload from "../middleware/upload.js";

const router=express.Router();


router.post(
"/",
upload.single("image"),
createNote
);

router.get(
"/",
getAllNotes
);

router.get(
"/:id",
getNoteById
);

router.put(
"/:id",
upload.single("image"),
updateNote
);

router.delete(
"/:id",
deleteNote
);

export default router;