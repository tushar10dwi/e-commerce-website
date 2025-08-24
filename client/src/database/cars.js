// const cars = [
//   { id: 1, name: "Vintage Racer", company: "Hot Wheels", price: "$25", img: "/images/hotwheels1.jpg" },
//   { id: 2, name: "Muscle Speedster", company: "Matchbox", price: "$30", img: "/images/matchbox1.jpg" },
//   { id: 3, name: "City Roadster", company: "Majorette", price: "$22", img: "/images/majorette1.jpg" },
//   { id: 4, name: "Classic Coupe", company: "Hot Wheels", price: "$28", img: "/images/hotwheels2.jpg" },
//   { id: 5, name: "Rescue Truck", company: "Matchbox", price: "$18", img: "/images/matchbox2.jpg" },
//   { id: 6, name: "Off-road Adventure", company: "Majorette", price: "$27", img: "/images/majorette2.jpg" }
// ];

// export default cars;

export default async function fetchCars(name) {
  try {
    const response = (
      await fetch(
        `https://api.api-ninjas.com/v1/cars?model=${name}`,
        {
          method: "GET",
          headers: {
            "X-Api-Key": "4J/lA0WjLpbdNlFr2ITXMw==z0YudZKGT5M9kkWk"
          },
          mode: "cors",
        }
      )
    )
    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error);
  }
}