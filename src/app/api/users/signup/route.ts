// // export const runtime = "nodejs";


import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { type } from "os"
import { log } from "console";


connect()



export async function POST(request: NextRequest) {


    try {
        const reqBody = await request.json()
        const { username, email, password } = reqBody;
        // Check if user exists
        const user = await User.findOne({ email });
        console.log(user, "user from signup");
        if (user) {
            return NextResponse.json({ message: "User already exists" }, { status: 400 })
        }
        // Hash password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        })

        const savedUser = await newUser.save()

        return NextResponse.json({
            message: "User created successfully",
            success: true,
            user: savedUser
        })

    } catch (error) {
        console.error("Signup error:", error)
        return NextResponse.json({ message: "Internal Server Error", error }, { status: 500 })
    }
}