const BASE_URL = "https://www.uspaycheck.com";

export default function sitemap() {
  const paths = [
    "/",
    "/Salary-Calculator",
    "/income-tax-calculator",
    "/about",
    "/contact",
    "/privacy",
    "/disclaimer",
    "/terms",
  ];

  return paths.map((path) => ({ url: `${BASE_URL}${path}` }));
}