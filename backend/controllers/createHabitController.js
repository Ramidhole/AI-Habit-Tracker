import Habit from "../models/Habit.js";
import Habit from "../models/Habit.js"
export const createHabit = async(req,res)=>{
    try{
        const{
            name,
            description,
            category,
            frequency,
            targetDays,
            color,
            icon,} = req.body;

            if(!name){
                return res.status(400).json({message:"Habit name is required"});
        }

        const habitCount = await Habit.countDocuments({userId:req.user._id});
        const habit = await Habit.create({

            userId:req.user._id,
            name,
            description,
            category,
            frequency,
            targetDays,
            color,
            icon,
            order:habitCount,
        });
        res.status(201).json(habit);
    } catch (error) {
        res.status(500).json({ message: error.message });   
    }
};

