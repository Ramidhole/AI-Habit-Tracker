import Habit from "../models/Habit.js"
import HabitLog from "../models/HabitLog.js"

export const reorderHabits = async (req, res) => {
  try {
    const { order } = req.body
    if (!Array.isArray(order)) {
      return res.status(400).json({ message: "order must be an array" })
    }

    await Promise.all(
      order.map((id, idx) =>
        Habit.updateOne(
          { _id: id, userId: req.user._id },
          { $set: { order: idx } },
        ),
      ),
    )

    res.json({ message: "reorderd" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}