import express from "express"
import { getsignIn, getSignUp } from "../controllers/user.controller.js";

const router=express.Router();

router.post("/signup",getSignUp);
router.post("/signin",getsignIn)

export default router;