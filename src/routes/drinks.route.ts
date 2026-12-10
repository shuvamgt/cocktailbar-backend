import {Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import {addDrink, fetchDrinks, updateDrink, removeDrink} from "../controller/drink.controller.js";
const drinkRouter = Router();
drinkRouter.get("/fetch",fetchDrinks);
drinkRouter.post("/add", authenticate, addDrink);
drinkRouter.put('/update/:id',authenticate, updateDrink);
drinkRouter.delete("/remove/:id", authenticate, removeDrink);
export default drinkRouter;