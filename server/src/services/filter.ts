import { orders } from "../config/data";

export interface DateInfo {
  minDate: string;
  maxDate: string;
  dates: string[];
}

export interface FiltersResponse {
  states: string[];
  dateInfoByState: Record<string, DateInfo>;
}

const generateFilters = () => {
  const statesSet = new Set<string>();
  const map: Record<
    string,
    { minDate: string; maxDate: string; dates: Set<string> }
  > = {};

  orders.forEach((order) => {
    const state = order.State;
    const date = order["Order Date"];

    statesSet.add(state);

    if (!map[state]) {
      map[state] = {
        minDate: date,
        maxDate: date,
        dates: new Set(),
      };
    }

    map[state].dates.add(date);

    if (date < map[state].minDate) map[state].minDate = date;
    if (date > map[state].maxDate) map[state].maxDate = date;
  });

  const formatted: any = {};

  Object.keys(map).forEach((state) => {
    formatted[state] = {
      minDate: map[state].minDate,
      maxDate: map[state].maxDate,
      dates: Array.from(map[state].dates).sort(),
    };
  });

  return {
    states: Array.from(statesSet).sort(),
    dateInfoByState: formatted,
  };
};

const filtersData = generateFilters();

export const getFiltersService = (): FiltersResponse => {
  return filtersData;
};
