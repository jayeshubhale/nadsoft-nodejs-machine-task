const express = require("express");
const {
  registerStudent,
  getAllStudentsController,
  getStudentByIdController,
  updateStudentController,
  deleteStudentController,
} = require("../controllers/userController");

const router = express.Router();

router.post("/create-student", registerStudent);
router.get("/get-all-student", getAllStudentsController);
router.get("/students/:id", getStudentByIdController);
router.put("/student-update/:id", updateStudentController);
router.delete("/students-delete/:id", deleteStudentController);
module.exports = router;
