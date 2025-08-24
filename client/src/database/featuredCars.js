import fetchCars from "./cars";
import { createCarImage } from "./createCarImage";

const featured = [
    "aventador",
    "m8",
    "chiron",
    "r8",
    "720s",
    "mustang",
    "supra",
    "gt-r"
];

async function featuredCarDetails() {
  const featuredList = await Promise.all(
    featured.map(async (car) => {
      const data = await fetchCars(car);
      const { make, model, year } = data[0];
      const img = await createCarImage(data[0]);
      return { make, model, year, price: "$49",img};
    })
  );
  console.log(featuredList);
  return featuredList;
}

export default featuredCarDetails;