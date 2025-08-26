const express = require('express')
const { createStudent, getAStudent, getAllStudent, updateOneStudent, deleteOneStudent } = require("../controller/studentController");


const router = express.Router();

router.post('/student',createStudent);
router.get('/student/:id',getAStudent);
router.get('/student',getAllStudent);
router.patch('/student/:id',updateOneStudent);
router.delete('student/:id',deleteOneStudent);

module.exports = router;
