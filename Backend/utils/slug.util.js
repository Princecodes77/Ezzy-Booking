
const slugify = (value) => {
    if (typeof value !== "string") {
        return "";
    }

    return value
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");
};

export default slugify;