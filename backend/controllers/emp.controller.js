const { Employee } = require("../models/emp.models")
const sequelize = require("../config/db.config")


// create a new employee
const createEmploye = async (req, res) => {
    console.log("Create employee function hit");
    console.log("Create emp details:, ", req.body)
    const { firstName, lastName, email, phone, emergencyContact, status } = req.body;

    //something missed from teh required details
    if(!firstName || !lastName || !email || !phone || !status){
       return res.status(400).json({message : "Required details are missing"})
    }


    try {
        const employee = await Employee.create({
            firstName,
            lastName,
            email,
            phone,
            emergencyContact,
            status
        });
        res.status(201).json({ message: "Employe created successfully", employee });
        console.log("Employee created successfully:", employee);
    } catch (error) {
        res.status(400).json({ message: error.message });
        console.error("Error in creating employee:", error);
    }

}


const getAllEmploye = async (req, res) => {

    try {
        const employeslist = await Employee.findAll()
        res.status(201).json({ message: "Get All Employe success", employeslist })


    } catch (error) {
        res.send(404).json({ message: error.message })

    }
}

const editEmployeDetails = async (req, res) => {

    console.log("edit funciton is hited")
    console.log("update req body",req.body)

    const { id } = req.params;
    console.log("req id" ,id)
    const { firstName, lastName, email, phone, status } = req.body;
    

    //employe exist or not
    const employe = await Employee.findByPk(id);

    if (!employe) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    // if present update details for employe

    try {
        await employe.update({
            firstName,
            lastName,
            email,
            phone,
            status
        })

        return res.status(200).json({
            message: "Employee updated successfully",
            employe
        });

    } catch (error) {
        return res.status(500).send({
            message: error.message
        });
    }


}

const deleteEmploye= async (req,res)=>{
    
const {id}= req.params;
console.log("req id for delete", id )
const employe = await Employee.findByPk(id);
console.log("employe found for delete",employe)

// check exist or not
if(!employe){
    return res.status(404).json({
            message: "Employee not found"
        });
}
console.log("employe found for delete",employe)

try {
    await employe.destroy()
    where:{
        id:id
    }
    return res.status(200).json({
            message: "Employe deleted successfully",
            employe
        });

} catch (error) {
    return res.status(500).send({
            message: error.message
        });
    
}



}




module.exports = {
    createEmploye,
    getAllEmploye,
    editEmployeDetails,
    deleteEmploye
}   