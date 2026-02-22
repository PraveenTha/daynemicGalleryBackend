const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

async function createAdmin() {
  try {
    const existingAdmin = await Admin.findOne({ email: "admin@gmail.com" });

    if (existingAdmin) {
      console.log("Admin already exists ❌");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin@123", 10);

    const admin = new Admin({
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    await admin.save();
    console.log("Admin Created Successfully ✅");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit();
  }
}

createAdmin();