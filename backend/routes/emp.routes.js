const express= require('express');

const {createEmploye, getAllEmploye, editEmployeDetails, deleteEmploye, } = require('../controllers/emp.controller');
const router= express.Router();



router.post("/createEmploye",createEmploye);
router.get("/getAllEmploye", getAllEmploye)
router.patch("/editEmploye/:id", editEmployeDetails)
router.delete("/delete/:id", deleteEmploye)

module.exports=router 
