import { timeToMinutes } from "./time.util.js";

const toMinutes = (value) =>
    typeof value === "number" ? value : timeToMinutes(value);

/**
 * Checks whether two time intervals [firstStart, firstEnd) and [secondStart, secondEnd) overlap.
 * Accepts "HH:mm" strings or minute numbers.
 */
export const timeOverlap = (firstStart, firstEnd, secondStart, secondEnd) => {
    const startA = toMinutes(firstStart);
    const endA = toMinutes(firstEnd);
    const startB = toMinutes(secondStart);
    const endB = toMinutes(secondEnd);

    return startA < endB && startB < endA;
};
