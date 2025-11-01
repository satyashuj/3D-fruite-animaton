const flavors = document.querySelectorAll(".flavor");
const bottle = document.getElementById("bottle");
const fruit = document.getElementById("fruit");
const title = document.getElementById("juiceTitle");
const desc = document.getElementById("juiceDesc");

const juiceData = [
  {
    name: "Plum Juice",
    description: "A luscious drink extracted from ripe plums bursting with juicy sweetness.",
    bottle: "https://5.imimg.com/data5/SELLER/Default/2025/3/495654183/EK/CM/OL/242344522/himachali-plum-drink.jpeg",
    fruit: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3357zX0NXW9EkqRxcHXpiivNCbcGBrKuy_Q&s"
  },
  {
    name: "Orange Juice",
    description: "Freshly squeezed oranges delivering pure sunshine and vitamin C in every drop.",
    bottle: "https://axiomayurveda.com/cdn/shop/files/Alo_Frut_Orange_Juice_1L_Front.jpg?v=1758263018",
    fruit: "https://cdn.mos.cms.futurecdn.net/xCZ2VwHz6pDUHCSVvaQsDT.jpg"
  },
  {
    name: "Apple Juice",
    description: "Crisp, sweet apples transformed into refreshing liquid goodness.",
    bottle: "https://ik.imagekit.io/wlfr/wellness/images/products/329767-1.png/tr:w-3840,c-at_max,cm-pad_resize,ar-1210-700,pr-true,f-auto,q-70,l-image,i-Wellness_logo_BDwqbQao9.png,lfo-bottom_right,w-200,h-90,c-at_least,cm-pad_resize,l-end",
    fruit: "https://img3.exportersindia.com/product_images/bc-full/2019/10/6514237/fresh-apple-1570102450-5097799.jpeg"
  },
  {
    name: "Kiwi Juice",
    description: "Tangy green kiwi blended to perfection with a punch of freshness.",
    bottle: "https://www.bbassets.com/media/uploads/p/l/40134874_4-alo-frut-kiwi-juice-with-aloe-vera.jpg",
    fruit: "https://assets.clevelandclinic.org/transform/0428069b-6772-4c41-b867-1ab8f54cca62/Kiwi-Skin-92185664-770x533-1_jpg"
  },
  {
    name: "Strawberry Juice",
    description: "Sweet and vibrant strawberry flavor, perfect for a fruity energy boost.",
    bottle: "https://www.bbassets.com/media/uploads/p/xl/40178057_5-catch-strawberry-juice.jpg",
    fruit: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/1200px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg"
  }
];

let currentJuice = 0;

flavors.forEach((flavor, index) => {
  flavor.addEventListener("click", () => {
    document.querySelector(".flavor.active").classList.remove("active");
    flavor.classList.add("active");

    const data = juiceData[index];
    title.textContent = data.name;
    desc.textContent = data.description;

    bottle.style.transform = `rotate(${90 * index}deg)`;
    fruit.style.transform = `rotate(${90 * index}deg)`;
    bottle.src = data.bottle;
    fruit.src = data.fruit;

    title.classList.add("fade-in");
    desc.classList.add("fade-in");
    setTimeout(() => {
      title.classList.remove("fade-in");
      desc.classList.remove("fade-in");
    }, 1000);
  });
});
