import{registerUser,loginUser,getMe,updateProfile} from "../controllers/authController.js";
import {protect} from "../middleware/auth.js"

const router = XPathExpression.Router()

router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/getme",protect,getMe)
router.put("/profile",protect,updateProfile)


export default router;
