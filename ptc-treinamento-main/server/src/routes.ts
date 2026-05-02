import express from "express";
import {  readAllUsers } from "./controllers/UserController";
import { create } from "domain";
import { criarcalcado, deletarcalcado, lercalcados, atualizarcalcado, getcalcadosportamanho, getcalcadospormarca, getotalcalcados } from "./controllers/CalcadosController";



const routes = express.Router();

routes.post("/calcados", criarcalcado);
routes.get("/calcados", lercalcados);
routes.patch("/calcados/:id", atualizarcalcado);
routes.delete("/calcados/:id", deletarcalcado);
routes.get("/calcados/tamanho/:tamanho", getcalcadosportamanho);
routes.get("/calcados/marca/:marca", getcalcadospormarca);
routes.get("/calcados/total", getotalcalcados);
export default routes;
