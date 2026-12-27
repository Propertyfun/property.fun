/** Always ends in a slash, matching the address GitHub Pages serves. */
const url = (process.env.SITE_URL || "https://property.fun").replace(/\/*$/, "/");

export const site = {
  name: "Property.fun",
  title: "Property.fun | Fun, interactive property games",
  description:
    "A collection of fun, interactive games inspired by the world of property.",
  /** Full address of the deployed site. The deploy workflow sets SITE_URL. */
  url,
  linkedin: "https://www.linkedin.com/company/propertyfun",
};
