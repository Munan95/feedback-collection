require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("../model/admin");
  
const createAdmin = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URL);

        const existingAdmin = await Admin.findOne({
            email: process.env.ADMIN_EMAIL,
        });

        if(existingAdmin){
            console.log("Admin Already Exist");
            process.exit(0);
        }

        await Admin.create({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
        });

        console.log("Admin Create Success!");
        process.exit(0);
    }catch(error){
        console.log(error.message);
        process.exit(1);
    }
};

createAdmin();