import {Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import {addDrink, fetchDrinks} from "../controller/drink.controller.js";
const drinkRouter = Router();
drinkRouter.get("/fetch",fetchDrinks);
drinkRouter.post("/add", authenticate, addDrink);

export default drinkRouter;