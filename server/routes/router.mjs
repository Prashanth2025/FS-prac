import { Router } from "express";
import { palController, primeController } from "../controller/prime.mjs";
import { ageStats, createUser,deleteUser,getByage,getUser, updateUser } from "../controller/userController.mjs";
import { Login, Signup } from "../controller/userCredentials.mjs";
import { isAuth } from "../middleware/auth.mjs";
let router=Router()

router.post("/prime",primeController)
router.post("/pali",palController)
router.post('/user',createUser)
router.get('/',getUser)
router.get('/byage',getByage)
router.get('/stats',ageStats)
router.use(isAuth)


router.delete("/:id",deleteUser)
router.put("/:id",updateUser)

router.post('/signup',Signup)
router.post('/login',Login)
export default router