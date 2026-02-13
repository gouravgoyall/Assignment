import fs from "fs";
import path from "path";
import { Order } from "../types/order";

const dataPath = path.join(__dirname, "../../data/sales.json");

const rawData = fs.readFileSync(dataPath, "utf-8");

export const orders: Order[] = JSON.parse(rawData);
