/** "Uttar Pradesh" -> "uttar-pradesh", "Jammu & Kashmir" -> "jammu-and-kashmir" */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
