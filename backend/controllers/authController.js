import jwt from 'jsonwebtoken';
import User from '../models/User.js';


const signToken =(id)=>
    jwt.sign({id}, process.env.JWT_SECRET, 
        {expiresIn: process.env.JWT_EXPIRES_IN||"30d"});
        

        export const registerUser = async (req,res) =>{

            try{

                const {name,email,password}=req.body;

                if(!name || !email || !password){
                    return res.status(400).json({message:"name, email and password required"})
                }

                if(password.length<6){
                    return res.status(400).json({message:"password must be at least 6 characters"})
                }
                
                const userExists = await User.findOne({email:email.toLowerCase()});
                if(userExists){
                    return res.status(400).json({message:"User already exists"})
                }

                const user = await User.create({
                    name,
                    email:email.toLowerCase(),
                    password,   
                    avatar:name.charAt(0).toUpperCase()
                })

    
                const token = signToken(user._id);
                res.status(201).json({user, token});



            } catch (error) {
                res.status(500).json({message:"Error registering user", error})
            }
        };
    
             export const loginUser = async (req,res) =>{
            try{
                const {email,password}=req.body;    
                if(!email || !password){
                    return res.status(400).json({message:"email and password required"})
                }

                const user = await User.findOne({email:email.toLowerCase()});
                if(!user||!(await user.matchPassword(password))){
                    return res.status(401).json({message:"Invalid email or password"})
                }

                const token = signToken(user._id);
                res.status(200).json({user, token});    
            }
            catch(error){
                res.status(500).json({message:error.message})            }
        };

        export const getMe = async (req,res) =>{
            res.json({user:req.user});
        }

        export const updateProfile = async(req,res)=>{

            try{
                const {name,morningMotivation} =req.body;
                const user =await User.findById(req.user._id);
                if(name !== undefined){
                    user.name=name;
                    user.avatar=name.charAt(0).toUpperCase();
                }
                if(morningMotivation !== undefined){
                    user.morningMotivation=morningMotivation;
                }
                await user.save();
                res.json({user});
            } catch (error) {
                res.status(500).json({message:error.message});      
            }
        }