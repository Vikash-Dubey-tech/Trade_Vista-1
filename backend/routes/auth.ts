import express, { Router } from "express";
import { prisma } from "../db";
import bcrypt from "bcryptjs";
import jwt  from "jsonwebtoken";


const authRouter = Router();

authRouter.use(express.json());

//const secret_key = process.env.secret_Key;



authRouter.post("/signup", async (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;

    if(!username || !password) return res.json({message : "please give the full credentials"});

    const existing  = await prisma.user.findUnique({
        where:{ name : username }
    });
    if(existing)return res.json({message : "User already exists"});

    const hashedPassword = await bcrypt.hash(password,10); //salting+hashing
    const user = await prisma.user.create({
        data:{
            name : username,
            password : hashedPassword
        }
    });


    res.status(201).json({id : user.id, name: user.name});

})

authRouter.post("/signin", async (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;

    if(!username || !password) return res.json({message : "please give the full credentials"});

    const existingUser  = await prisma.user.findUnique({
        where:{ name : username }
    });
    if(!existingUser)return res.json({message : "User Not exists"});

    //password matching
    const matched = await bcrypt.compare(password,existingUser.password)// first salting then comapring
    if(!matched)return res.status(401).json({message : "invalid credential"});

    const token = jwt.sign({
        id : existingUser.id
    },"vikash123")

    return res.status(201).json({token : token});
})


export default authRouter;