import fetchCars from "./cars";
import { createCarImage } from "./createCarImage";

const Cars = [
  "aventador",
  "m8",
  "chiron",
  "r8",
  "720s",
  "mustang",
  "supra",
  "gt-r",
  "nsx",
  "4c",
  "vantage",
  "db11",
  "dbssuperleggera",
  "vanquish",
  "one77",
  "r8",
  "ttrs",
  "rs5coupe",
  "m1",
  "m2",
  "m3",
  "m4",
  "z3mcoupe",
  "z4mcoupe",
  "z8",
  "i8",
  "veyron",
  "chiron",
  "camaross",
  "camarozl1",
  "corvettec6",
  "corvettec7",
  "corvettec8stingray",
  "corvettez06",
  "cobaltss",
  "viper",
  "challengersrthellcat",
  "296gtb",
  "458italia",
  "488gtb",
  "812superfast",
  "f8tributo",
  "portofino",
  "roma",
  "sf90stradale",
  "gt",
  "mustanggt",
  "mustangshelbygt350",
  "mustangshelbygt500",
  "s2000",
  "genesiscoupe",
  "ftype",
  "xkr",
  "agera",
  "jesko",
  "aventador",
  "diablo",
  "gallardo",
  "huracan",
  "murcielago",
  "elise",
  "exige",
  "evora",
  "emira",
  "granturismo",
  "rx7",
  "rx8",
  "mx5miata",
  "mp412c",
  "570s",
  "600lt",
  "650s",
  "675lt",
  "720s",
  "765lt",
  "p1",
  "slsamg",
  "gtamg",
  "3000gt",
  "eclipsegsx",
  "350z",
  "370z",
  "gtr",
  "silvias15",
  "zonda",
  "huayra",
  "firebirdtransam",
  "718boxster",
  "718cayman",
  "911carrera",
  "911turbo",
  "911gt3",
  "911gt2rs",
  "918spyder",
  "cobra",
  "brz",
  "roadster",
  "86",
  "celicagtfour",
  "mr2",
  "supraa80",
  "grsupraa90",
  "sagaris",
  "accord","civic","insight","legend","fit","crv","pilot","odyssey","ridgeline",
  "camry","avalon","corolla","yaris","prius","crown","sienna","tacoma","tundra","landcruiser","sequoia",
  "sentra","altima","maxima","rogue","murano","pathfinder","armada","frontier","titan","versa","leaf","ariya",
  "jetta","passat","golf","arteon","touareg","tiguan","taos","polo","amarok",
  "a3","a4","a5","a6","a7","a8","q3","q5","q7","q8","etron",
  "cla","cls","eclass","sclass","glc","gle","gls","glb","eqs","eqe","eqc",
  "3series","5series","7series","x1","x3","x5","x6","x7","ix",
  "focus","fusion","taurus","escape","edge","explorer","expedition","bronco","maverick","f150","f250","f350",
  "charger","magnum","avenger","dart","journey","durango","nitro",
  "impala","malibu","cruze","spark","sonic","trailblazer","equinox","traverse","suburban","tahoe","colorado","silverado","blazer",
  "escalade","ct4","ct5","xt4","xt5","xt6","lyriq","celestiq",
  "sts","dts","eldorado","seville","deville","fleetwood","allante",
  "continental","mkz","mkx","aviator","navigator","corsair",
  "wrangler","cherokee","renegade","compass","gladiator","patriot",
  "outback","forester","impreza","legacy","ascent","crosstrek","justy","leone",
  "mirage","outlander","endeavor","montero","pajero","eclipsecross",
  "optima","forte","rio","stinger","seltos","sorento","sportage","telluride","k900",
  "elantra","sonata","accent","venue","creta","kona","tucson","santafe","palisade","ioniq","genesis",
  "cx3","cx30","cx5","cx50","cx7","cx9","mazda2","mazda3","mazda6",
  "peugeot208","peugeot308","peugeot408","peugeot508","peugeot2008","peugeot3008","peugeot5008",
  "clio","megane","talisman","captur","koleos","arkana","espace",
  "panda","tipo","bravo","500x","doblo","punto","sedici","stilo",
  "giulia","stelvio","tonale","mito","159","brera","spider",
  "panamera","cayenne","macan","taycan","carrera","boxster","cayman",
   "911","speedster","turbo","targa","gt3","gt2","carrera4","rsr","supercup",
  "huracan","gallardo","aventador","revuelto","centenario","veneno","sian","urus","miura","countach","diablo","murcielago",
  "db11","db9","dbs","vantage","virage","rapide","lagonda","valkyrie","vanquish",
  "phantom","ghost","wraith","dawn","spectre","cullinan",
  "flyingspur","continentalgt","mulsanne","azure","brooklands","arnage","bentayga",
  "chiron","veyron","divo","bolide","centodieci",
  "agera","jesko","gemera","regera","one1",
  "huayra","zonda","utopia",
  "senna","p1","speedtail","artura","720s","765lt","570s","600lt","650s","f1",
  "agera","koenigsegg","jesko","gemera","regera",
  "lotusevora","lotusexige","lotuselise","lotuseletre","lotusesprit",
  "supra","celica","mr2","soarer","gt86","86","chaser","markx","cressida",
  "skyline","gtr","silvia","180sx","240sx","fairladyz","300zx","350z","370z","zproto","patrolnismo",
  "rx7","rx8","mx5","cosmo","efini","familia","axela","atenza",
  "integra","nsx","s2000","prelude","crx","beat","vezel","stepwgn","stream",
  "lancer","eclipse","galant","diamante","carisma","fto","gto",
  "300c","crossfire","pacifica","sebring","voyager","ptcruiser",
  "astra","vectra","corsa","insignia","mokka","zafira","antara","adam",
  "cl65","sl65","slr","amgone","eqb","eqv","eqt",
  "defender","discovery","freelander","rangeclassic","rangerover","velar","sport","evoque",
  "xetype","xj","xk","xf","fpace","epace","iace","ftype",
  "lagunaseca","daytona","panther","fiero","solstice","firebird","transam","bonneville","grandprix",
  "catera","brougham","coupe","eldorado","allante","brougham",
  "karif","mc20","levante","ghibli","quattroporte","biturbo","granturismo","grancabrio",
  "308","328","348","355","360","430","458","488","f8","sf90","laferrari","daytona","mondial","testarossa","enzo",
  "coronet","belvedere","barracuda","challenger","roadrunner","superbee","duster","chargerdaytona",
  "delorean","ds","ami","2cv","cactus","c3","c4","c5","c6","c7","c8"
];

const featured = Cars.slice(0,8);
const allCars = [... new Set(Cars)];

async function featuredCarDetails() {
  const featuredList = await Promise.all(
    featured.map(async (car) => {
      const data = await fetchCars(car);

      if (!data[0] || Object.keys(data[0]).length === 0) {
        return null; // skip invalid
      }

      const { make, model, year } = data[0];
      const img = await createCarImage(data[0]);
      return { make, model, year, price: "$49",img};
    })
  );
  console.log(featuredList);
  return featuredList.filter(Boolean);
}

async function carDetails(page) {
  const featuredList = await Promise.all(
    allCars.slice(page*12,(page+1)*12).map(async (car) => {
      const data = await fetchCars(car);

      if (!data[0] || Object.keys(data[0]).length === 0) {
        return null; // skip invalid
      }

      const { make, model, year } = data[0];
      const img = await createCarImage(data[0]);
      return { make, model, year, price: "$49",img};
    })
  );
  console.log(featuredList);
  return featuredList.filter(Boolean);
}

async function makeDetails() {
  const featuredList = await Promise.all(
    allCars.map(async (car) => {
      const data = await fetchCars(car);

      if (!data[0] || Object.keys(data[0]).length === 0) {
        return null; // skip invalid
      }

      const { make } = data[0];
      return make;
    })
  );
  console.log(featuredList);
  return featuredList.filter(Boolean);
}

export {featuredCarDetails, carDetails, makeDetails};