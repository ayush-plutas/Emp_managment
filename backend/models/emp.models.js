const {DataTypes}= require('sequelize'); 
const {sequelize}= require('../config/db.config');



const Employee= sequelize.define('employes_records',{
    firstName:{
        type: DataTypes.STRING,
        allowNull: false
    },

    lastName:{
        type: DataTypes.STRING,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    phone:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    emergencyContact:{
        type: DataTypes.STRING,
        allowNull:true
    },
    status:{
        type: DataTypes.ENUM('active','separated'),
        defaultValue: 'active',
        allowNull:true
    }
})


module.exports= {Employee};