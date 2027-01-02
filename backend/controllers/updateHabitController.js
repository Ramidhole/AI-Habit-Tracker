import Habit from "../models/Habit.js"
import HabitLog from "../models/HabitLog.js"

export const updateHabit = async(req,res)=>{
    try{

        const habit = await Habit.findOne({_id:req.params.id,userId:req.user._id});
        if(!habit){
            return res.status(404).json({message:"Habit not found"});
        }
        const fieldsToUpdate = ["name","description","category","frequency","targetDays","color","icon","order"];


        for(const field of fieldsToUpdate){
            if(req.body[field]!==undefined){
                habit[field]=req.body[field];
            }
        }

        await habit.save();
        res.json(habit);


    }

    catch(error) {
        res.status(500).json({ message: error.message });
    }

}
