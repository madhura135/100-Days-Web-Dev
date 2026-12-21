import Cards from "./Components/Cards";

const foodItems = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    isVeg: true,
    type: "North-Indian",
    rating: 4.6,
    reviewsCount: 340,
    price: 280,
    portion: "Serves 2 (450g)",
    prepTime: "25 mins",
    isBestseller: true,
    description:
      "Soft cottage cheese cubes simmered in a rich, creamy tomato and cashew gravy flavored with kasuri methi.",
    image: "../images/paneerButterMasala.jpg",
  },
  {
    id: 2,
    name: "Hyderabadi Chicken Dum Biryani",
    isVeg: false,
    type: "North-Indian",
    rating: 4.8,
    reviewsCount: 890,
    price: 340,
    portion: "Full (650g) + Raita",
    prepTime: "35 mins",
    isBestseller: true,
    description:
      "Aromatic basmati rice slow-cooked on dum with tender marinated chicken, saffron, and caramelized onions.",
    image: "../images/HyderabadiChickenDumBiryani.jpg",
  },
  {
    id: 3,
    name: "Mysore Masala Dosa",
    isVeg: true,
    type: "South-Indian",
    rating: 4.5,
    reviewsCount: 510,
    price: 150,
    portion: "1 Pc + Sambar & 2 Chutneys",
    prepTime: "15 mins",
    isBestseller: true,
    description:
      "Crispy fermented rice crepe smeared with spicy red garlic chutney and stuffed with seasoned potato mash.",
    image: "../images/Mysore Masala Dosa.jpg",
  },
  {
    id: 4,
    name: "Chicken Hakka Noodles",
    isVeg: false,
    type: "Chinese",
    rating: 4.3,
    reviewsCount: 215,
    price: 220,
    portion: "Regular (500g)",
    prepTime: "20 mins",
    isBestseller: false,
    description:
      "Wok-tossed noodles stir-fried with shredded chicken, crunchy bell peppers, cabbage, and savory soy sauce.",
    image: "../images/Chicken Hakka Noodles.jpg",
  },
  {
    id: 5,
    name: "Margherita Farmhouse Pizza",
    isVeg: true,
    type: "Italian",
    rating: 4.4,
    reviewsCount: 412,
    price: 399,
    portion: "Medium (10 inch / 6 Slices)",
    prepTime: "30 mins",
    isBestseller: false,
    description:
      "Hand-tossed crust topped with classic marinara sauce, mozzarella cheese, fresh basil, olives, and bell peppers.",
    image: "../images/Margherita Farmhouse Pizza.jpg",
  },
  {
    id: 6,
    name: "Butter Chicken (Murgh Makhani)",
    isVeg: false,
    type: "North-Indian",
    rating: 4.7,
    reviewsCount: 620,
    price: 360,
    portion: "Serves 2 (500g)",
    prepTime: "30 mins",
    isBestseller: true,
    description:
      "Chargrilled tandoori chicken pieces folded into a velvety, mildly spiced tomato and butter gravy.",
    image: "../images/Butter Chicken.jpg",
  },
  {
    id: 7,
    name: "Ghee Roast Idli Sambar",
    isVeg: true,
    type: "South-Indian",
    rating: 4.6,
    reviewsCount: 290,
    price: 120,
    portion: "3 Pcs + Sambar & Coconut Chutney",
    prepTime: "10 mins",
    isBestseller: false,
    description:
      "Steamed fluffy rice cakes drizzled with aromatic pure cow ghee, served hot with tangy lentil sambar.",
    // image: "../public/images/Ghee Roast Idli Sambar.jpg",
    image:"/images/Ghee Roast Idli Sambar.jpg",
  },
  {
    id: 8,
    name: "Veg Manchurian Gravy",
    isVeg: true,
    type: "Chinese",
    rating: 4.2,
    reviewsCount: 185,
    price: 190,
    portion: "8 Balls (400g)",
    prepTime: "20 mins",
    isBestseller: false,
    description:
      "Crispy mixed-vegetable dumplings tossed in a flavorful Indo-Chinese garlic, ginger, and dark soy gravy.",
    image: "../images/Veg Manchurian Gravy.jpg",
  },
  {
    id: 9,
    name: "Penne Alfredo Chicken Pasta",
    isVeg: false,
    type: "Italian",
    rating: 4.5,
    reviewsCount: 160,
    price: 310,
    portion: "Serves 1-2 (450g) + 2 Garlic Breads",
    prepTime: "25 mins",
    isBestseller: false,
    description:
      "Penne pasta coated in a rich parmesan white cream sauce with grilled herb chicken and black pepper.",
    image: "../images/Penne Alfredo Chicken Pasta.jpg",
  },
  {
    id: 10,
    name: "Malabar Fish Curry",
    isVeg: false,
    type: "South-Indian",
    rating: 4.7,
    reviewsCount: 275,
    price: 380,
    portion: "4 Pcs (500g)",
    prepTime: "30 mins",
    isBestseller: true,
    description:
      "Fresh kingfish steaks simmered in a coastal Kerala-style coconut milk, tamarind, and curry leaf gravy.",
    image: "../public/images/Malabar Fish Curry.jpg",
  },
];

function App() {
  return (
    <>
      <div className="flex flex-row flex-wrap">
        {
          foodItems.map((item) => (
          <Cards
          image={item.image} 
          name={item.name}
          desc={item.description}
           />
        )
        )
        }
      </div>
    </>
  );
}
export default App;
