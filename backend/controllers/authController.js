import jwt from 'jsonwebtoken';
import User from '../models/User.js';


const signToken =(id)=>
    jwt.sign({id}, process.env.JWT_SECRET, 
        {expiresIn: process.env.JWT_EXPIRES_IN||"30d"});
        

        export const registerUser = async (req,res) =>{

            try{

                const {name,email,password}=req.body;

                if(!name || !email || !password){
                    return res.status(400).json({message:"name email and password required"})
                }

                if(password.length<6){
                    return res.status(400).json({message:"password must be at least 6 characters"})
                }
                
                const userExists = await User.findOne({email:email.toLowerCase()});
                if(userExists){
                    return res.status(400).json({message:"User already exists"})
                }


            } catch (error) {
                res.status(500).json({message:"Error registering user", error})
            }
        }