const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

/**
 * Converts a "HH:mm" 24-hour time string to total minutes since midnight.
 */
export const timeToMinutes = (time) => {
    if (typeof time !== "string" || !TIME_REGEX.test(time.trim())) {
        throw new Error(`Invalid time format "${time}". Expected "HH:mm".`);
    }
    const [hours, minutes] = time.trim().split(":").map(Number);
    return hours * 60 + minutes;
};

/**
 * Converts total minutes since midnight (0-1439) to a "HH:mm" 24-hour time string.
 */
export const minutesToTime = (totalMinutes) => {
    if (
        typeof totalMinutes !== "number" ||
        !Number.isInteger(totalMinutes) ||
        totalMinutes < 0 ||
        totalMinutes >= 1440
    ) {
        throw new Error(
            `Invalid totalMinutes "${totalMinutes}". Expected an integer between 0 and 1439.`
        );
    }
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

/**
 * Returns true if startTime and endTime are valid "HH:mm" strings and startTime < endTime.
 */
export const isValidTimeRange = (startTime, endTime) => {
    try {
        return timeToMinutes(startTime) < timeToMinutes(endTime);
    } catch {
        return false;
    }
};

/**
 * Returns the day of the week (0 = Sunday .. 6 = Saturday) for a given Date or date string.
 */
export const getDayOfWeek = (date) => {
    const parsed = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(parsed.getTime())) {
        throw new Error(`Invalid date "${date}".`);
    }
    return parsed.getDay();
};
