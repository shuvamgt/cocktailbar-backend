import { Router } from "express";
import {
    fetchAllMembers,
    addAMember,
    fetchAllPlans,
    handleAddAPlan,
    fetchAllRewards,
    addAReward
}
    from "../controller/membership.controller.js"
const memebershipRouter = Router();
memebershipRouter.get("/fetch/members", fetchAllMembers)
memebershipRouter.post("/add/member", addAMember)
memebershipRouter.get("/fetch/plans", fetchAllPlans)
memebershipRouter.post("/add/plans", handleAddAPlan)
memebershipRouter.get("/fetch/rewards", fetchAllRewards)
memebershipRouter.post("/add/rewards", addAReward)
export default memebershipRouter;
