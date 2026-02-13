import { orders } from "../config/data";

const uniqueStates = Array.from(
  new Set(orders.map((order) => order.State))
).sort((a, b) => a.localeCompare(b));

export const getUniqueStatesService = (): string[] => {
  return uniqueStates;
};
