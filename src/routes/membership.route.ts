import { Router } from "express";
import {
    fetchAllMembers,
    addAMember,
    updateMember,
    deleteMember,
    fetchAllPlans,
    handleAddAPlan,
    updatePlan,
    deletePlan,
    fetchAllRewards,
    addAReward,
    deleteReward
}
    from "../controller/membership.controller.js"
const memebershipRouter = Router();
memebershipRouter.get("/fetch/members", fetchAllMembers)
memebershipRouter.post("/add/member", addAMember)
memebershipRouter.put("/update/member/:id", updateMember)
memebershipRouter.delete("/delete/member/:id", deleteMember)
memebershipRouter.get("/fetch/plans", fetchAllPlans)
memebershipRouter.post("/add/plans", handleAddAPlan)
memebershipRouter.put("/update/plan/:id", updatePlan)
memebershipRouter.delete("/delete/plan/:id", deletePlan)
memebershipRouter.get("/fetch/rewards", fetchAllRewards)
memebershipRouter.post("/add/rewards", addAReward)
memebershipRouter.delete("/delete/reward/:id", deleteReward)
export default memebershipRouter;
