import User from "../models/user.models.js";
import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'

export const getSignUp = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // 1️⃣ Validate input
    if (!email || !password) {
        res.status(400);
        throw new Error("Please enter both email and password");
    }

    // 2️⃣ Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({
            message:"user already exist"
        })
       
    }


    // 3️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


    //create user
    const user = await User.create({ email, password: hashedPassword });

    res.status(201).json({
        message: "User Created Sucessfully !!",
        user: {
            id: user._id,
            email: user.email,
        }
    })

});

export const getsignIn = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // 1️⃣ Validate input
    if (!email || !password) {
        res.status(400);
        throw new Error("Please enter both email and password");
    }

    const UserExist = await User.findOne({ email });
    if (!UserExist) {
        return res.status(400).json({
            message: "User Not Found!!"
        })
    }  
    console.log(process.env.JWT_SECRET)

    //Compare Password
    const isMatch = await bcrypt.compare(password, UserExist.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials!" });
    }

    // 4️⃣ Generate JWT Token
    const token = jwt.sign(
        { id: UserExist._id, email: UserExist.email },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
    );


    res.status(200).json({
        message: "User logged in successfully",
        data: {
            name: UserExist.name,
            email: UserExist.email,
            token: token,
        },
    });
});
