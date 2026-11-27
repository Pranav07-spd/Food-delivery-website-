const STORAGE_KEY = "foodFactoryCart";
const COUPON_KEY = "foodFactoryCoupon";
const ORDER_KEY = "foodFactoryLastOrder";
const ORDER_HISTORY_KEY = "foodFactoryOrderHistory";
const PROFILE_KEY = "foodFactoryDemoProfile";
const ADDRESS_KEY = "foodFactorySavedAddresses";
const FAVORITES_KEY = "foodFactoryFavorites";
const SUPPORT_KEY = "foodFactoryLastSupportTicket";
const PROFILE_RETURN_PAGES = [
  "index.html",
  "menu.html",
  "cart.html",
  "checkout.html",
  "account.html",
  "order-success.html",
  "support.html",
  "track-order.html"
];

const products = [
  {
    id: "garden-glow-bowl",
    name: "Garden Glow Bowl",
    category: "Veg",
    price: 249,
    description: "Crunchy greens, roasted chickpeas, avocado, and a zippy lemon dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    alt: "Fresh garden salad with greens and vegetables",
    time: "20–25 min",
    featured: true,
    popular: true
  },
  {
    id: "smoky-chicken-plate",
    name: "Smoky Chicken Plate",
    category: "Non-Veg",
    price: 329,
    description: "Juicy, spice-rubbed chicken with herby rice and a cool mint dip.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    alt: "Grilled chicken served with fresh herbs",
    time: "25–30 min",
    featured: true,
    popular: true
  },
  {
    id: "sunny-pesto-pasta",
    name: "Sunny Pesto Pasta",
    category: "Veg",
    price: 279,
    description: "Basil pesto, parmesan, and sweet cherry tomatoes tossed with pasta.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    alt: "Pasta with vegetables and fresh herbs",
    time: "20–25 min",
    featured: true,
    popular: true
  },
  {
    id: "happy-burger",
    name: "The Happy Burger",
    category: "Non-Veg",
    price: 299,
    description: "Our house chicken patty, melty cheese, crisp lettuce, and secret sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    alt: "A stacked burger with lettuce and tomato",
    time: "20–25 min",
    featured: true,
    popular: true
  },
  {
    id: "chocolate-hug-cake",
    name: "Chocolate Hug Cake",
    category: "Desserts",
    price: 189,
    description: "Soft, rich chocolate cake with silky frosting. A hug on a plate.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    alt: "Chocolate cake topped with chocolate frosting",
    time: "15–20 min",
    featured: true,
    popular: true
  },
  {
    id: "berry-nice-sundae",
    name: "Berry Nice Sundae",
    category: "Desserts",
    price: 169,
    description: "Vanilla scoops, juicy berries, and a little drizzle of something sweet.",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
    alt: "A scoop of ice cream with a sweet topping",
    time: "15–20 min",
    featured: true,
    popular: false
  },
  {
    id: "masala-chai",
    name: "Masala Chai",
    category: "Beverages",
    price: 79,
    description: "Indian tea simmered with milk and warming spices.",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=800&q=80",
    alt: "A traditional tea pot and cup set",
    time: "10–15 min",
    featured: true,
    popular: true
  },
  {
    id: "house-filter-coffee",
    name: "House Filter Coffee",
    category: "Beverages",
    price: 99,
    description: "Rich, smooth coffee brewed fresh and finished just the way you like it.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    alt: "Freshly poured coffee served in cups",
    time: "10–15 min",
    featured: true,
    popular: false
  },
  {
    id: "paneer-tikka-wrap",
    name: "Paneer Tikka Wrap",
    category: "Veg",
    price: 229,
    description: "Smoky paneer, crunchy vegetables, and mint chutney in a soft wrap.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    alt: "A freshly made wrap filled with vegetables",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "mushroom-toast",
    name: "Wild Mushroom Toast",
    category: "Veg",
    price: 239,
    description: "Sautéed mushrooms, herbs, and whipped ricotta on toasted sourdough.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    alt: "A toasted open sandwich topped with fresh ingredients",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "butter-chicken",
    name: "Butter Chicken Bowl",
    category: "Non-Veg",
    price: 369,
    description: "Tender chicken in a creamy tomato gravy with fragrant basmati rice.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    alt: "A bowl of chicken curry served with rice",
    time: "30–35 min",
    featured: false,
    popular: true
  },
  {
    id: "crispy-chicken-bites",
    name: "Crispy Chicken Bites",
    category: "Non-Veg",
    price: 249,
    description: "Golden, crunchy chicken pieces with a house-made dipping sauce.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    alt: "Crispy fried chicken bites",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "saffron-biryani",
    name: "Saffron Chicken Biryani",
    category: "Non-Veg",
    price: 349,
    description: "Aromatic basmati rice, slow-cooked chicken, and a hint of saffron.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    alt: "A fragrant plate of biryani rice",
    time: "30–35 min",
    featured: false,
    popular: true
  },
  {
    id: "paneer-makhani-bowl",
    name: "Paneer Makhani Bowl",
    category: "Veg",
    price: 319,
    description: "Soft paneer in a buttery tomato sauce with fluffy basmati rice.",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    alt: "Indian curry with paneer and herbs",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "gulab-jamun-cheesecake",
    name: "Gulab Jamun Cheesecake",
    category: "Desserts",
    price: 219,
    description: "Creamy baked cheesecake with cardamom and a gulab jamun finish.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    alt: "A decorated slice of cheesecake",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "mango-lassi",
    name: "Mango Lassi",
    category: "Beverages",
    price: 129,
    description: "A chilled, creamy mango and yoghurt blend with a pinch of cardamom.",
    image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=800&q=80",
    alt: "A chilled golden mango drink in a glass",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "margherita-pizza",
    name: "Stone-Baked Margherita",
    category: "Veg",
    price: 299,
    description: "A crisp, hand-stretched base with tomato, mozzarella, and fresh basil.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    alt: "A freshly baked pizza topped with basil and cheese",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "hakka-noodles",
    name: "Street-Style Hakka Noodles",
    category: "Veg",
    price: 219,
    description: "Wok-tossed noodles with crisp vegetables and a savoury house sauce.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
    alt: "A bowl of noodles with fresh vegetables",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "dal-makhani-rice",
    name: "Dal Makhani & Jeera Rice",
    category: "Veg",
    price: 289,
    description: "Slow-simmered black lentils with buttery cumin rice and fresh coriander.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    alt: "A traditional Indian meal served with rice",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "aloo-tikki-chaat",
    name: "Aloo Tikki Chaat",
    category: "Veg",
    price: 179,
    description: "Crispy potato patties with cool yoghurt, tangy chutneys, and sev.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    alt: "A colourful plate of Indian street-food snacks",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "tandoori-chicken-tikka",
    name: "Tandoori Chicken Tikka",
    category: "Non-Veg",
    price: 329,
    description: "Char-grilled chicken marinated with yoghurt, ginger, and house spices.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    alt: "Char-grilled chicken pieces with herbs",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "chicken-shawarma-roll",
    name: "Chicken Shawarma Roll",
    category: "Non-Veg",
    price: 269,
    description: "Spiced chicken, crunchy pickles, and garlic sauce in warm flatbread.",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80",
    alt: "A toasted wrap filled with sliced meat and vegetables",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "coastal-fish-curry",
    name: "Coastal Fish Curry",
    category: "Non-Veg",
    price: 389,
    description: "Tender fish in a coconut-rich curry with steamed basmati rice.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    alt: "A seafood dish served with fresh herbs",
    time: "30–35 min",
    featured: false,
    popular: false
  },
  {
    id: "pepper-chicken",
    name: "Pepper Chicken",
    category: "Non-Veg",
    price: 319,
    description: "Juicy chicken tossed with cracked pepper, curry leaves, and lime.",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80",
    alt: "A plate of seasoned grilled chicken",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "classic-tiramisu",
    name: "Classic Tiramisu",
    category: "Desserts",
    price: 239,
    description: "Espresso-soaked sponge layered with mascarpone and cocoa.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    alt: "A layered tiramisu dessert dusted with cocoa",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "sticky-date-pudding",
    name: "Sticky Date Pudding",
    category: "Desserts",
    price: 199,
    description: "Warm date sponge finished with butterscotch sauce and vanilla cream.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
    alt: "A plated dessert with cream and sweet sauce",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "caramel-custard",
    name: "Caramel Custard",
    category: "Desserts",
    price: 149,
    description: "Silky baked custard with a golden layer of house-made caramel.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
    alt: "A smooth caramel dessert served on a plate",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "brownie-sundae",
    name: "Warm Brownie Sundae",
    category: "Desserts",
    price: 209,
    description: "Fudgy chocolate brownie, vanilla ice cream, and warm chocolate sauce.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    alt: "A rich chocolate brownie dessert",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "fresh-lime-soda",
    name: "Fresh Lime Soda",
    category: "Beverages",
    price: 89,
    description: "Fresh lime, chilled soda, and a hint of mint. Choose sweet or salted.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
    alt: "A refreshing lime and mint drink over ice",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "mango-iced-tea",
    name: "Mango Iced Tea",
    category: "Beverages",
    price: 119,
    description: "Black tea poured over ice with ripe mango and a squeeze of lemon.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    alt: "A clear glass of freshly brewed tea",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "rose-falooda",
    name: "Rose Falooda",
    category: "Beverages",
    price: 159,
    description: "A chilled rose and milk treat with basil seeds and a scoop of ice cream.",
    image: "https://images.unsplash.com/photo-1543255006-d6395b6f1171?auto=format&fit=crop&w=800&q=80",
    alt: "A creamy dessert drink topped with ice cream",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    category: "Beverages",
    price: 139,
    description: "A bold double espresso poured over ice and chilled water.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    alt: "A glass of iced black coffee",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "truffle-mushroom-risotto",
    name: "Truffle Mushroom Risotto",
    category: "Veg",
    price: 359,
    description: "Creamy arborio rice with roasted mushrooms, parmesan, and a touch of truffle.",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80",
    alt: "A freshly prepared vegetarian meal with greens and grains",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "mediterranean-mezze-bowl",
    name: "Mediterranean Mezze Bowl",
    category: "Veg",
    price: 319,
    description: "Hummus, crisp vegetables, warm grains, olives, and lemon tahini.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    alt: "A colourful bowl of fresh vegetables and grains",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "falafel-pita",
    name: "Crispy Falafel Pita",
    category: "Veg",
    price: 259,
    description: "Golden falafel, crunchy salad, and tahini yoghurt in soft pita bread.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
    alt: "A fresh vegetarian pita meal with colourful vegetables",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "roasted-veggie-bowl",
    name: "Roasted Veggie Grain Bowl",
    category: "Veg",
    price: 289,
    description: "Seasonal roasted vegetables, quinoa, greens, and herbed dressing.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    alt: "A bowl of fresh greens and roasted vegetables",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "spinach-ricotta-ravioli",
    name: "Spinach & Ricotta Ravioli",
    category: "Veg",
    price: 329,
    description: "Pillowy pasta filled with spinach and ricotta in a sage butter sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    alt: "A plated pasta dish topped with fresh herbs",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "grilled-chicken-skewers",
    name: "Grilled Chicken Skewers",
    category: "Non-Veg",
    price: 349,
    description: "Tender marinated chicken grilled over high heat with a mint dip.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
    alt: "A savoury grilled chicken dish served with herbs",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "korean-crispy-chicken",
    name: "Korean Crispy Chicken",
    category: "Non-Veg",
    price: 329,
    description: "Crispy chicken tossed in a sweet and spicy Korean-style glaze.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    alt: "Golden crispy chicken pieces ready to serve",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "bbq-chicken-wings",
    name: "Smoky BBQ Chicken Wings",
    category: "Non-Veg",
    price: 289,
    description: "Juicy wings coated in smoky barbecue glaze with a creamy dip.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    alt: "Smoky grilled meat served hot from the grill",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "garlic-butter-prawns",
    name: "Garlic Butter Prawns",
    category: "Non-Veg",
    price: 429,
    description: "Pan-seared prawns with garlic butter, parsley, and a squeeze of lemon.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    alt: "A savoury seafood meal served with vegetables",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "lamb-seekh-kebab",
    name: "Lamb Seekh Kebab",
    category: "Non-Veg",
    price: 379,
    description: "Spiced minced lamb grilled on skewers and served with cooling chutney.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",
    alt: "A freshly cooked savoury meat dish",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "vanilla-berry-cheesecake",
    name: "Vanilla Berry Cheesecake",
    category: "Desserts",
    price: 229,
    description: "Silky vanilla cheesecake topped with a bright mix of seasonal berries.",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80",
    alt: "A slice of creamy cheesecake served for dessert",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "belgian-chocolate-mousse",
    name: "Belgian Chocolate Mousse",
    category: "Desserts",
    price: 199,
    description: "Airy dark chocolate mousse finished with cocoa and chocolate curls.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    alt: "A rich chocolate dessert finished with chocolate",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "strawberry-sundae",
    name: "Strawberry Sundae",
    category: "Desserts",
    price: 189,
    description: "Vanilla bean ice cream with fresh strawberries and berry sauce.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    alt: "A scoop of ice cream served as a sweet dessert",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "cinnamon-churros",
    name: "Cinnamon Sugar Churros",
    category: "Desserts",
    price: 179,
    description: "Warm, crisp churros rolled in cinnamon sugar with chocolate dip.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
    alt: "A golden sweet treat served with a dipping sauce",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "cookie-skillet",
    name: "Chocolate Chip Cookie Skillet",
    category: "Desserts",
    price: 219,
    description: "A warm, gooey chocolate chip cookie with a scoop of vanilla ice cream.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
    alt: "Freshly baked chocolate chip cookies",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "strawberry-banana-smoothie",
    name: "Strawberry Banana Smoothie",
    category: "Beverages",
    price: 159,
    description: "A refreshing blend of strawberries, banana, and creamy yoghurt.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80",
    alt: "A berry and banana smoothie served chilled",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "tropical-mango-smoothie",
    name: "Tropical Mango Smoothie",
    category: "Beverages",
    price: 149,
    description: "Ripe mango blended with pineapple and a splash of coconut milk.",
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=800&q=80",
    alt: "A bright mango smoothie in a glass",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "fresh-orange-juice",
    name: "Fresh Orange Juice",
    category: "Beverages",
    price: 119,
    description: "Freshly squeezed oranges served chilled, with no added sugar.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
    alt: "A glass of freshly squeezed orange juice",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "iced-matcha-latte",
    name: "Iced Matcha Latte",
    category: "Beverages",
    price: 169,
    description: "Smooth ceremonial-style matcha whisked with milk and poured over ice.",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
    alt: "A green matcha latte with delicate latte art",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "peach-iced-tea",
    name: "Peach Iced Tea",
    category: "Beverages",
    price: 129,
    description: "Black tea steeped fresh, chilled, and finished with ripe peach.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    alt: "A chilled amber iced tea with citrus",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "cardamom-saffron-latte",
    name: "Cardamom Saffron Latte",
    category: "Beverages",
    price: 179,
    description: "Silky steamed milk with espresso, fragrant cardamom, and a touch of saffron.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    alt: "A creamy iced latte with a smooth coffee finish",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "belgian-hot-chocolate",
    name: "Belgian Hot Chocolate",
    category: "Beverages",
    price: 159,
    description: "A rich, velvety chocolate drink finished with a delicate cocoa dusting.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80",
    alt: "A rich chocolate drink topped with cream",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "blueberry-mint-smoothie",
    name: "Blueberry Mint Smoothie",
    category: "Beverages",
    price: 169,
    description: "Blueberries and yoghurt blended smooth with a bright hint of fresh mint.",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&q=80",
    alt: "Colorful berry smoothies served chilled",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "watermelon-basil-cooler",
    name: "Watermelon Basil Cooler",
    category: "Beverages",
    price: 139,
    description: "Fresh watermelon and lime shaken with basil for a crisp summer cooler.",
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80",
    alt: "A bright red fruit cooler with fresh herbs",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "virgin-mango-mojito",
    name: "Virgin Mango Mojito",
    category: "Beverages",
    price: 149,
    description: "Sweet mango, muddled mint, and sparkling lime served over ice.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80",
    alt: "A sparkling fruit mocktail served over ice",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "pineapple-coconut-cooler",
    name: "Pineapple Coconut Cooler",
    category: "Beverages",
    price: 159,
    description: "Pineapple juice and creamy coconut blended into a tropical refresher.",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80",
    alt: "Fresh pineapple for a tropical coconut cooler",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "rose-lemonade",
    name: "Rose Lemonade",
    category: "Beverages",
    price: 129,
    description: "Tart fresh lemon balanced with floral rose and a splash of soda.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    alt: "A refreshing rosy citrus drink served over ice",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "espresso-frappe",
    name: "Espresso Frappe",
    category: "Beverages",
    price: 189,
    description: "A chilled blend of espresso, milk, and ice with a smooth coffee finish.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    alt: "A tall iced coffee frappe",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "tender-coconut-water",
    name: "Tender Coconut Water",
    category: "Beverages",
    price: 99,
    description: "Naturally sweet, chilled coconut water served with a squeeze of lime.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Drinking_Coconut_Water_-_Fresh_Coconut_-_Kauai.jpg/960px-Drinking_Coconut_Water_-_Fresh_Coconut_-_Kauai.jpg",
    alt: "Fresh tender coconut water with a straw and lime",
    imageCredit: {
      author: "Tony Webster",
      source: "https://commons.wikimedia.org/wiki/File:Drinking_Coconut_Water_-_Fresh_Coconut_-_Kauai.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    },
    time: "5–10 min",
    featured: false,
    popular: false
  },
  {
    id: "pomegranate-spritzer",
    name: "Pomegranate Spritzer",
    category: "Beverages",
    price: 149,
    description: "Pomegranate and citrus topped with sparkling water for a ruby-red fizz.",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    alt: "Ruby red fruit spritzers with fresh citrus",
    time: "10–15 min",
    featured: false,
    popular: false
  },
  {
    id: "chole-bhature",
    name: "Chole Bhature",
    category: "Veg",
    price: 249,
    description: "Fluffy bhature served with slow-cooked chickpeas, pickled onion, and green chutney.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Chole_Bhature_1.jpg/960px-Chole_Bhature_1.jpg",
    alt: "A plate of chole bhature with chickpea curry and fried bread",
    imageCredit: {
      author: "Gaurav Dhwaj Khadka",
      source: "https://commons.wikimedia.org/wiki/File:Chole_Bhature_1.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "masala-dosa",
    name: "Masala Dosa",
    category: "Veg",
    price: 229,
    description: "Crisp rice crepe filled with spiced potato, served with sambar and coconut chutney.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
    alt: "A golden masala dosa with chutneys and sambar",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer",
    category: "Veg",
    price: 289,
    description: "Soft paneer folded into a creamy spinach gravy with ginger and warming spices.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    alt: "A bowl of Indian spinach curry garnished with herbs",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "rajma-chawal",
    name: "Rajma Chawal",
    category: "Veg",
    price: 259,
    description: "Slow-simmered kidney bean curry served with steamed basmati rice.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Rajma_Chawal_Rajma_Rice.jpg/960px-Rajma_Chawal_Rajma_Rice.jpg",
    alt: "A plate of rajma curry served over basmati rice",
    imageCredit: {
      author: "Sayanilive",
      source: "https://commons.wikimedia.org/wiki/File:Rajma_Chawal_Rajma_Rice.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "pav-bhaji",
    name: "Mumbai Pav Bhaji",
    category: "Veg",
    price: 229,
    description: "Buttery toasted pav with a spiced vegetable mash, chopped onion, and lemon.",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
    alt: "A Mumbai-style Indian meal served with soft bread rolls",
    time: "20–25 min",
    featured: false,
    popular: false
  },
  {
    id: "samosa-chaat",
    name: "Samosa Chaat",
    category: "Veg",
    price: 169,
    description: "Crisp samosas topped with chickpeas, cooling yoghurt, chutneys, and sev.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    alt: "Golden Indian samosas served with chutney",
    time: "15–20 min",
    featured: false,
    popular: false
  },
  {
    id: "chicken-chettinad",
    name: "Chicken Chettinad",
    category: "Non-Veg",
    price: 379,
    description: "South Indian chicken curry with roasted spices, curry leaves, and coconut.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    alt: "A bowl of rich Indian chicken curry",
    time: "30–35 min",
    featured: false,
    popular: false
  },
  {
    id: "amritsari-fish-fry",
    name: "Amritsari Fish Fry",
    category: "Non-Veg",
    price: 349,
    description: "Crisp, spice-marinated fish finished with lemon and served with mint chutney.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    alt: "A freshly cooked fish fillet served with greens",
    time: "25–30 min",
    featured: false,
    popular: false
  },
  {
    id: "lamb-rogan-josh",
    name: "Lamb Rogan Josh",
    category: "Non-Veg",
    price: 429,
    description: "Slow-braised lamb in a fragrant Kashmiri-style gravy with warming spices.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    alt: "A rich Indian lamb curry served with flatbread",
    time: "35–40 min",
    featured: false,
    popular: false
  },
  {
    id: "malai-kofta",
    name: "Malai Kofta",
    category: "Veg",
    price: 309,
    description: "Tender paneer and potato dumplings in a delicately spiced cream sauce.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
    alt: "A creamy Indian paneer curry garnished with herbs",
    time: "25–30 min",
    featured: false,
    popular: false
  }
];

const menuCategories = {
  "Starters": new Set([
    "mushroom-toast", "crispy-chicken-bites", "tandoori-chicken-tikka",
    "grilled-chicken-skewers", "korean-crispy-chicken", "bbq-chicken-wings",
    "garlic-butter-prawns", "lamb-seekh-kebab", "amritsari-fish-fry"
  ]),
  "Street Food": new Set([
    "hakka-noodles", "aloo-tikki-chaat", "chole-bhature", "masala-dosa",
    "pav-bhaji", "samosa-chaat"
  ]),
  "Main Courses": new Set([
    "smoky-chicken-plate", "coastal-fish-curry", "pepper-chicken",
    "palak-paneer", "chicken-chettinad", "lamb-rogan-josh", "malai-kofta"
  ]),
  "Biryani & Rice": new Set([
    "saffron-biryani", "dal-makhani-rice", "rajma-chawal"
  ]),
  "Bowls & Salads": new Set([
    "garden-glow-bowl", "butter-chicken", "paneer-makhani-bowl",
    "mediterranean-mezze-bowl", "roasted-veggie-bowl"
  ]),
  "Pizza & Pasta": new Set([
    "sunny-pesto-pasta", "margherita-pizza", "truffle-mushroom-risotto",
    "spinach-ricotta-ravioli"
  ]),
  "Burgers & Wraps": new Set([
    "happy-burger", "paneer-tikka-wrap", "chicken-shawarma-roll", "falafel-pita"
  ])
};

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

function readProfile() {
  try {
    const profile = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
    return profile && typeof profile.name === "string" && typeof profile.email === "string"
      ? profile
      : null;
  } catch (error) {
    console.error("Could not read the demo profile.", error);
    return null;
  }
}

function getSafeProfileReturnTarget(target) {
  if (typeof target !== "string") {
    return "";
  }

  const cleanTarget = target.split("#")[0];
  const queryIndex = cleanTarget.indexOf("?");
  const page = queryIndex === -1 ? cleanTarget : cleanTarget.slice(0, queryIndex);
  if (PROFILE_RETURN_PAGES.indexOf(page) === -1) {
    return "";
  }
  if (page !== "track-order.html" || queryIndex === -1) {
    return page;
  }

  const orderId = new URLSearchParams(cleanTarget.slice(queryIndex + 1)).get("order");
  return orderId ? page + "?order=" + encodeURIComponent(orderId) : page;
}

function getCurrentPageReturnTarget() {
  const page = window.location.pathname.split("/").pop();
  if (PROFILE_RETURN_PAGES.indexOf(page) === -1) {
    return "menu.html";
  }
  if (page === "track-order.html") {
    const orderId = new URLSearchParams(window.location.search).get("order");
    return orderId ? page + "?order=" + encodeURIComponent(orderId) : page;
  }
  return page;
}

function requireDemoProfile(returnTarget, pendingProductId) {
  if (readProfile()) {
    return true;
  }

  const nextPage = getSafeProfileReturnTarget(returnTarget) || getCurrentPageReturnTarget();
  const signInQuery = new URLSearchParams({ return: nextPage });
  if (products.some(function (product) { return product.id === pendingProductId; })) {
    signInQuery.set("add", pendingProductId);
  }
  window.location.replace("account.html?" + signInQuery.toString());
  return false;
}

function guardPageAccess() {
  const currentPage = window.location.pathname.split("/").pop();
  if (!currentPage || currentPage === "index.html" || currentPage === "account.html" || readProfile()) {
    return true;
  }
  return requireDemoProfile(getCurrentPageReturnTarget());
}

function readFavorites() {
  try {
    const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    if (!Array.isArray(favorites)) {
      throw new Error("Saved favorites are not a list.");
    }
    return favorites.filter(function (id, index) {
      return typeof id === "string" && favorites.indexOf(id) === index &&
        products.some(function (product) { return product.id === id; });
    });
  } catch (error) {
    console.error("Could not read saved favorites.", error);
    return [];
  }
}

function readSavedAddresses() {
  try {
    const addresses = JSON.parse(localStorage.getItem(ADDRESS_KEY) || "[]");
    if (!Array.isArray(addresses)) {
      throw new Error("Saved addresses are not a list.");
    }
    return addresses.filter(function (address) {
      return address && typeof address.name === "string" &&
        typeof address.phone === "string" && typeof address.address === "string" &&
        typeof address.city === "string" && typeof address.pincode === "string";
    });
  } catch (error) {
    console.error("Could not read saved addresses.", error);
    return [];
  }
}

function readOrderHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(ORDER_HISTORY_KEY) || "[]");
    if (!Array.isArray(history)) {
      throw new Error("Order history is not a list.");
    }
    return history.filter(function (order) {
      return order && typeof order.id === "string" && Array.isArray(order.items);
    });
  } catch (error) {
    console.error("Could not read order history.", error);
    return [];
  }
}

function readOrders() {
  const history = readOrderHistory();
  try {
    const lastOrder = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
    if (lastOrder && typeof lastOrder.id === "string" && Array.isArray(lastOrder.items) &&
      !history.some(function (order) { return order.id === lastOrder.id; })) {
      history.push(lastOrder);
    }
  } catch (error) {
    console.error("Could not read the latest demo order.", error);
  }
  return history.sort(function (a, b) {
    return Number(b.createdAt || 0) - Number(a.createdAt || 0);
  });
}

function updateAccountLinks() {
  const profile = readProfile();
  document.querySelectorAll("[data-account-link]").forEach(function (link) {
    link.textContent = profile ? "Account" : "Sign in";
  });
}

function readCart() {
  let savedCart;

  try {
    savedCart = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    return [];
  }

  if (!savedCart) {
    return [];
  }

  try {
    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      throw new Error("Saved cart data is not a list.");
    }

    return parsedCart.filter(function (line) {
      return line && typeof line.id === "string" && Number.isInteger(line.quantity) && line.quantity > 0 &&
        products.some(function (product) {
        return product.id === line.id;
        });
    });
  } catch (error) {
    console.error("Could not parse the saved cart.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    return true;
  } catch (error) {
    console.error("Could not save the cart.", error);
    announceCartMessage("Your browser couldn't save the cart. Please check your browser storage settings.");
    return false;
  }
}

function announceCartMessage(message) {
  const liveMessage = document.querySelector(".cart-message, .app-message");
  if (liveMessage) {
    liveMessage.textContent = message;
  }
}

function cartQuantity(id, cart) {
  const line = cart.find(function (item) {
    return item.id === id;
  });
  return line ? line.quantity : 0;
}

function setCartQuantity(id, quantity) {
  if (!requireDemoProfile()) {
    return;
  }

  const product = products.find(function (item) {
    return item.id === id;
  });
  if (!product) {
    return;
  }

  const cart = readCart();
  const nextCart = cart.filter(function (item) {
    return item.id !== id;
  });

  if (quantity > 0) {
    nextCart.push({ id: id, quantity: quantity });
  }

  if (saveCart(nextCart)) {
    refreshApp();
    return true;
  }
  return false;
}

function addToCart(id) {
  if (!requireDemoProfile(undefined, id)) {
    return;
  }

  const cart = readCart();
  const line = cart.find(function (item) {
    return item.id === id;
  });
  const nextQuantity = line ? line.quantity + 1 : 1;
  const saved = setCartQuantity(id, nextQuantity);

  const product = products.find(function (item) {
    return item.id === id;
  });
  if (product && saved) {
    announceCartMessage(product.name + " added to your cart.");
  }
}

function renderQuantityAction(product, cart, signedIn) {
  if (!signedIn) {
    return '<button class="add-button" type="button" data-add-id="' +
      escapeHtml(product.id) + '" aria-label="Sign in to order ' +
      escapeHtml(product.name) + '" title="Sign in to start ordering">SIGN IN</button>';
  }

  const quantity = cartQuantity(product.id, cart);
  if (quantity === 0) {
    return '<button class="add-button" type="button" data-add-id="' + escapeHtml(product.id) + '" aria-label="Add ' + escapeHtml(product.name) + ' to cart">ADD <span aria-hidden="true">+</span></button>';
  }

  return '<div class="quantity-control" aria-label="' + escapeHtml(product.name) + ', quantity ' + quantity + '">' +
    '<button type="button" data-quantity-id="' + escapeHtml(product.id) + '" data-delta="-1" aria-label="Remove one ' + escapeHtml(product.name) + '">−</button>' +
    '<span>' + quantity + '</span>' +
    '<button type="button" data-quantity-id="' + escapeHtml(product.id) + '" data-delta="1" aria-label="Add one ' + escapeHtml(product.name) + '">+</button>' +
    '</div>';
}

function renderFavoriteButton(product, favorites) {
  const isFavorite = favorites.indexOf(product.id) !== -1;
  const label = (isFavorite ? "Remove " : "Save ") + product.name + " " +
    (isFavorite ? "from" : "to") + " favorites";
  return '<button class="favorite-button' + (isFavorite ? " is-favorite" : "") +
    '" type="button" data-favorite-id="' + escapeHtml(product.id) +
    '" aria-label="' + escapeHtml(label) + '" aria-pressed="' + isFavorite +
    '" title="' + escapeHtml(label) + '"><span aria-hidden="true">' +
    (isFavorite ? "♥" : "♡") + '</span></button>';
}

function renderProductCard(product, cart, favorites, signedIn) {
  const categoryClass = product.category === "Non-Veg" ? "non-veg" :
    product.category === "Desserts" ? "dessert" : product.category === "Beverages" ? "drink" : "";
  const tag = product.category === "Beverages" ? "Beverage" : product.category;

  return '<article class="menu-card">' +
    '<div class="menu-image-wrap">' +
      '<img class="menu-image" src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.alt) + '" loading="lazy">' +
      renderFavoriteButton(product, favorites) +
      (product.popular ? '<span class="menu-badge">Popular</span>' : "") +
      (product.imageCredit
        ? '<span class="image-credit">Photo: <a href="' + escapeHtml(product.imageCredit.source) +
          '" target="_blank" rel="noopener noreferrer">' + escapeHtml(product.imageCredit.author) +
          '</a> · <a href="' + escapeHtml(product.imageCredit.licenseUrl) +
          '" target="_blank" rel="noopener noreferrer">' + escapeHtml(product.imageCredit.license) + '</a></span>'
        : "") +
    '</div>' +
    '<div class="menu-card-content">' +
      '<div class="menu-card-top"><h3>' + escapeHtml(product.name) + '</h3><span class="price">' + rupees.format(product.price) + '</span></div>' +
      '<p>' + escapeHtml(product.description) + '</p>' +
      '<div class="menu-meta"><span class="rating">✦ Made fresh</span><span aria-hidden="true">·</span><span>' + escapeHtml(product.time) + '</span></div>' +
      '<div class="menu-card-bottom"><span class="food-tag ' + categoryClass + '">' + escapeHtml(tag) + '</span>' + renderQuantityAction(product, cart, signedIn) + '</div>' +
    '</div>' +
  '</article>';
}

function updateCartCount(cart) {
  const count = cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  document.querySelectorAll(".cart-count").forEach(function (badge) {
    badge.textContent = count;
  });

  document.querySelectorAll(".cart-button").forEach(function (button) {
    button.setAttribute("aria-label", "Cart, " + count + (count === 1 ? " item" : " items"));
  });
}

function renderHomeMenu(cart) {
  const grid = document.querySelector("#featured-menu");
  if (!grid) {
    return;
  }

  const selectedFilter = document.querySelector('.filter-button[aria-pressed="true"]');
  const category = selectedFilter ? selectedFilter.dataset.filter : "All";
  const favorites = readFavorites();
  const signedIn = Boolean(readProfile());
  const shownProducts = products.filter(function (product) {
    return product.featured && (category === "All" || product.category === category);
  });

  grid.innerHTML = shownProducts.map(function (product) {
    return renderProductCard(product, cart, favorites, signedIn);
  }).join("");
}

function renderMenuPage(cart) {
  const grid = document.querySelector("#all-menu");
  if (!grid) {
    return;
  }

  const selectedMenuCategory = document.querySelector('.menu-category-filter[aria-pressed="true"]');
  const menuCategory = selectedMenuCategory ? selectedMenuCategory.dataset.menuCategory : "All";
  const search = (document.querySelector("#menu-search").value || "").trim().toLowerCase();
  const sortBy = document.querySelector("#menu-sort").value;
  const favorites = readFavorites();
  const signedIn = Boolean(readProfile());
  let shownProducts = products.filter(function (product) {
    const matchesMenuCategory = menuCategory === "All" ||
      (menuCategory === "Veg" || menuCategory === "Non-Veg" ||
        menuCategory === "Desserts" || menuCategory === "Beverages"
        ? product.category === menuCategory
        : menuCategories[menuCategory].has(product.id));
    const matchesSearch = (product.name + " " + product.description + " " + product.category).toLowerCase().includes(search);
    return matchesMenuCategory && matchesSearch;
  });

  if (sortBy === "price-low") {
    shownProducts = shownProducts.slice().sort(function (a, b) { return a.price - b.price; });
  } else if (sortBy === "price-high") {
    shownProducts = shownProducts.slice().sort(function (a, b) { return b.price - a.price; });
  } else if (sortBy === "name-asc") {
    shownProducts = shownProducts.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  } else if (sortBy === "name-desc") {
    shownProducts = shownProducts.slice().sort(function (a, b) {
      return b.name.localeCompare(a.name);
    });
  } else if (sortBy === "category") {
    shownProducts = shownProducts.slice().sort(function (a, b) {
      return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
    });
  } else if (sortBy === "quickest") {
    shownProducts = shownProducts.slice().sort(function (a, b) {
      const getMinutes = function (time) {
        const match = time.match(/\d+/);
        return match ? Number(match[0]) : Number.MAX_SAFE_INTEGER;
      };
      return getMinutes(a.time) - getMinutes(b.time) || a.name.localeCompare(b.name);
    });
  } else {
    shownProducts = shownProducts.slice().sort(function (a, b) {
      return Number(b.popular) - Number(a.popular);
    });
  }

  grid.innerHTML = shownProducts.length
    ? shownProducts.map(function (product) { return renderProductCard(product, cart, favorites, signedIn); }).join("")
    : '<div class="no-results">No menu items match your search. Try another name or category.</div>';
  const resultCount = document.querySelector("#result-count");
  if (resultCount) {
    resultCount.textContent = shownProducts.length + (shownProducts.length === 1 ? " menu item" : " menu items");
  }
}

function cartLines(cart) {
  return cart.map(function (line) {
    const product = products.find(function (item) {
      return item.id === line.id;
    });
    return product ? { product: product, quantity: line.quantity } : null;
  }).filter(Boolean);
}

function getTotals(cart) {
  const subtotal = cartLines(cart).reduce(function (sum, line) {
    return sum + line.product.price * line.quantity;
  }, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  const platformFee = subtotal === 0 ? 0 : 7;
  let coupon = "";
  try {
    coupon = localStorage.getItem(COUPON_KEY) || "";
  } catch (error) {
    console.error("Could not read the saved offer.", error);
  }
  const discount = coupon === "WELCOME10" ? Math.round(subtotal * 0.1) : 0;

  return {
    subtotal: subtotal,
    delivery: delivery,
    platformFee: platformFee,
    discount: discount,
    total: Math.max(0, subtotal + delivery + platformFee - discount),
    coupon: coupon
  };
}

function renderTotals(cart) {
  const totals = getTotals(cart);
  const values = {
    "#subtotal-value": totals.subtotal,
    "#delivery-value": totals.delivery,
    "#platform-fee-value": totals.platformFee,
    "#discount-value": totals.discount,
    "#total-value": totals.total
  };
  Object.keys(values).forEach(function (selector) {
    const target = document.querySelector(selector);
    if (target) {
      target.textContent = rupees.format(values[selector]);
    }
  });

  const couponInput = document.querySelector("#coupon-code");
  if (couponInput && totals.coupon) {
    couponInput.value = totals.coupon;
  }
  return totals;
}

function renderCartPage(cart) {
  const list = document.querySelector("#cart-items");
  if (!list) {
    return;
  }

  const lines = cartLines(cart);
  const cartEmpty = document.querySelector("#cart-empty");
  const cartContents = document.querySelector("#cart-contents");
  const summary = document.querySelector("#cart-summary");
  const signInRequired = document.querySelector("#cart-signin-required");

  if (!readProfile()) {
    if (signInRequired) {
      signInRequired.hidden = false;
    }
    cartEmpty.hidden = true;
    cartContents.hidden = true;
    summary.hidden = true;
    return;
  }

  if (signInRequired) {
    signInRequired.hidden = true;
  }

  if (lines.length === 0) {
    cartEmpty.hidden = false;
    cartContents.hidden = true;
    summary.hidden = true;
    return;
  }

  cartEmpty.hidden = true;
  cartContents.hidden = false;
  summary.hidden = false;
  list.innerHTML = lines.map(function (line) {
    const product = line.product;
    return '<article class="basket-item">' +
      '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.alt) + '">' +
      '<div><h3>' + escapeHtml(product.name) + '</h3><p>' + escapeHtml(product.category) + '</p>' +
      '<strong class="basket-item-price">' + rupees.format(product.price * line.quantity) + '</strong></div>' +
      '<div class="basket-item-actions">' + renderQuantityAction(product, cart, true) +
      '<button class="remove-item" type="button" data-remove-id="' + escapeHtml(product.id) + '">Remove</button></div>' +
      '</article>';
  }).join("");

  const itemCount = cart.reduce(function (total, item) { return total + item.quantity; }, 0);
  const countLabel = document.querySelector("#cart-item-count");
  if (countLabel) {
    countLabel.textContent = itemCount + (itemCount === 1 ? " item" : " items");
  }
  renderTotals(cart);
}

function renderCheckoutPage(cart) {
  const form = document.querySelector("#checkout-form");
  if (!form) {
    return;
  }

  const checkoutGrid = form.closest(".checkout-grid");
  const signInRequired = document.querySelector("#checkout-signin-required");
  const signedIn = Boolean(readProfile());
  if (signInRequired) {
    signInRequired.hidden = signedIn;
  }
  checkoutGrid.hidden = !signedIn;
  if (!signedIn) {
    form.hidden = true;
    return;
  }

  const hasItems = cartLines(cart).length > 0;
  const emptyNotice = document.querySelector("#checkout-empty");
  const submitButton = form.querySelector('button[type="submit"]');
  emptyNotice.hidden = hasItems;
  form.hidden = !hasItems;
  submitButton.disabled = !hasItems;
  renderTotals(cart);

  const checkoutItems = document.querySelector("#checkout-items");
  if (checkoutItems) {
    checkoutItems.innerHTML = cartLines(cart).map(function (line) {
      return '<div class="summary-row"><span>' + escapeHtml(line.product.name) + ' × ' + line.quantity + '</span><strong>' +
        rupees.format(line.product.price * line.quantity) + '</strong></div>';
    }).join("");
  }

  const profile = readProfile();
  if (profile && !form.elements.name.value) {
    form.elements.name.value = profile.name;
  }

  const addressSelect = document.querySelector("#saved-address");
  if (addressSelect) {
    const selectedValue = addressSelect.value;
    const addresses = readSavedAddresses();
    addressSelect.innerHTML = '<option value="">Enter a new address</option>' +
        addresses.map(function (address, index) {
          return '<option value="' + index + '">' + escapeHtml(address.address + ", " + address.city) + '</option>';
        }).join("");
    if (selectedValue && Number(selectedValue) < addresses.length) {
        addressSelect.value = selectedValue;
    }
  }
}

function renderOrderSuccess() {
  const orderNumber = document.querySelector("#order-number");
  if (!orderNumber) {
    return;
  }

  let savedOrder = null;
  try {
    savedOrder = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
  } catch (error) {
    console.error("Could not read the demo order confirmation.", error);
  }

  if (!savedOrder) {
    document.querySelector("#success-details").textContent = "No recent demo order was found in this browser.";
    orderNumber.textContent = "No order saved";
    return;
  }

  orderNumber.textContent = typeof savedOrder.id === "string" ? savedOrder.id : "Demo order";
  const total = Number.isFinite(savedOrder.total) ? savedOrder.total : 0;
  const customerName = typeof savedOrder.name === "string" ? savedOrder.name : "Guest";
  const paymentMethod = typeof savedOrder.payment === "string" ? savedOrder.payment : "unspecified";
  document.querySelector("#success-details").textContent =
    "Thanks, " + customerName + ". Your demo order total is " + rupees.format(total) +
    " and your selected payment method is " + paymentMethod + ".";
  const orderItems = document.querySelector("#success-items");
  orderItems.replaceChildren();
  if (Array.isArray(savedOrder.items)) {
    savedOrder.items.forEach(function (line) {
      if (!line || typeof line.id !== "string" || !Number.isInteger(line.quantity) || line.quantity < 1) {
        return;
      }

      const product = products.find(function (item) { return item.id === line.id; });
      if (product) {
        const orderItem = document.createElement("li");
        orderItem.textContent = product.name + " × " + line.quantity;
        orderItems.appendChild(orderItem);
      }
    });
  }
}

const trackingStatuses = [
  { title: "Order placed", description: "Your order is confirmed in this demo." },
  { title: "Being prepared", description: "The kitchen is preparing your favourites." },
  { title: "On the way", description: "Your delivery is on its way in this simulation." },
  { title: "Delivered", description: "This demo order has been marked delivered." }
];

function getTrackingStatusIndex(order) {
  return Number.isInteger(order.statusIndex)
    ? Math.min(trackingStatuses.length - 1, Math.max(0, order.statusIndex))
    : 0;
}

function renderTrackingPage() {
  const trackingContent = document.querySelector("#tracking-content");
  if (!trackingContent) {
    return;
  }

  const requestedOrder = new URLSearchParams(window.location.search).get("order");
  const orders = readOrders();
  const order = requestedOrder
    ? orders.find(function (item) { return item.id === requestedOrder; })
    : orders[0];
  const emptyState = document.querySelector("#tracking-empty");
  const emptyTitle = document.querySelector("#tracking-empty-title");
  const emptyMessage = document.querySelector("#tracking-empty-message");
  emptyState.hidden = Boolean(order);
  trackingContent.hidden = !order;
  if (!order) {
    if (requestedOrder) {
      emptyTitle.textContent = "We couldn’t find that demo order";
      emptyMessage.textContent = "It may have been cleared from this browser. Check your order history or place a new demo order.";
    }
    return;
  }

  const statusIndex = getTrackingStatusIndex(order);
  const orderPicker = document.querySelector("#tracking-order-picker");
  const orderSelect = document.querySelector("#tracking-order-select");
  orderPicker.hidden = orders.length < 2;
  if (orders.length > 1) {
    orderSelect.innerHTML = orders.map(function (item) {
      const itemStatusIndex = getTrackingStatusIndex(item);
      return '<option value="' + escapeHtml(item.id) + '"' +
        (item.id === order.id ? " selected" : "") + '>Order ' +
        escapeHtml(item.id) + ' · ' + escapeHtml(trackingStatuses[itemStatusIndex].title) + '</option>';
    }).join("");
  }

  document.querySelector("#tracking-order-number").textContent = "Order " + order.id;
  document.querySelector("#tracking-status").textContent = trackingStatuses[statusIndex].title;
  document.querySelector("#tracking-description").textContent = trackingStatuses[statusIndex].description;
  document.querySelector("#tracking-eta").textContent = [
    "About 30–40 minutes",
    "About 20–25 minutes",
    "About 5–10 minutes",
    "Delivered in this demo"
  ][statusIndex];
  document.querySelector("#tracking-progress").value = statusIndex;
  document.querySelector("#tracking-progress-label").textContent =
    "Step " + (statusIndex + 1) + " of " + trackingStatuses.length;

  const destination = document.querySelector("#tracking-destination");
  destination.textContent = order.address && typeof order.address.city === "string"
    ? "Delivering to " + order.address.city +
      (typeof order.address.pincode === "string" ? " · " + order.address.pincode : "")
    : "Delivery details are saved with this demo order.";
  document.querySelector("#tracking-order-date").textContent = Number.isFinite(order.createdAt)
    ? "Placed " + new Date(order.createdAt).toLocaleString()
    : "Order date not available";
  document.querySelector("#tracking-last-updated").textContent = Number.isFinite(order.statusUpdatedAt)
    ? "Last updated " + new Date(order.statusUpdatedAt).toLocaleString()
    : "Status update time not available";
  document.querySelector("#tracking-total").textContent =
    rupees.format(Number.isFinite(order.total) ? order.total : 0);

  const orderItems = document.querySelector("#tracking-items");
  orderItems.innerHTML = order.items.map(function (item) {
    if (!item || !Number.isInteger(item.quantity) || item.quantity < 1) {
      return "";
    }
    const product = products.find(function (productItem) { return productItem.id === item.id; });
    const itemName = product ? product.name :
      (typeof item.name === "string" ? item.name : "Menu item");
    return "<li>" + escapeHtml(itemName) + " <span>× " + item.quantity + "</span></li>";
  }).join("");

  document.querySelector("#tracking-steps").innerHTML = trackingStatuses.map(function (status, index) {
    const stepState = index < statusIndex ? "is-complete" : index === statusIndex ? "is-current" : "";
    const marker = index < statusIndex ? "✓" : String(index + 1);
    return '<li class="tracking-step ' + stepState + '"' +
      (index === statusIndex ? ' aria-current="step"' : '') + '><span class="tracking-marker">' +
      marker + '</span><span><strong>' + escapeHtml(status.title) +
      '</strong><small>' + escapeHtml(status.description) + '</small></span></li>';
  }).join("");

  const advanceButton = document.querySelector("#advance-tracking");
  advanceButton.disabled = statusIndex >= trackingStatuses.length - 1;
  advanceButton.textContent = advanceButton.disabled ? "Demo delivery complete" : "Advance demo stage";
}

function renderAccountPage() {
  const profileForm = document.querySelector("#profile-form");
  if (!profileForm) {
    return;
  }

  const profile = readProfile();
  const guestPanel = document.querySelector("#account-guest");
  const dashboard = document.querySelector("#account-dashboard");
  guestPanel.hidden = Boolean(profile);
  dashboard.hidden = !profile;
  if (!profile) {
    return;
  }

  document.querySelector("#account-welcome").textContent = "Welcome, " + profile.name + ".";
  document.querySelector("#account-email").textContent = profile.email;

  const orders = readOrders();
  const ordersList = document.querySelector("#account-orders");
  const noOrders = document.querySelector("#account-no-orders");
  noOrders.hidden = orders.length > 0;
  ordersList.innerHTML = orders.map(function (order) {
    const itemCount = Array.isArray(order.items)
      ? order.items.reduce(function (count, item) {
        return count + (item && Number.isInteger(item.quantity) ? item.quantity : 0);
      }, 0)
      : 0;
    const statusIndex = Number.isInteger(order.statusIndex)
      ? Math.min(trackingStatuses.length - 1, Math.max(0, order.statusIndex))
      : 0;
    const orderDate = Number.isFinite(order.createdAt)
      ? new Date(order.createdAt).toLocaleDateString()
      : "Date not available";
    const total = Number.isFinite(order.total) ? order.total : 0;
    return '<article class="order-history-card">' +
      '<div><strong>Order ' + escapeHtml(order.id) + '</strong><span>' +
      escapeHtml(orderDate) + ' · ' + itemCount + (itemCount === 1 ? ' item' : ' items') +
      '</span></div><div class="order-history-action"><span>' +
      escapeHtml(trackingStatuses[statusIndex].title) + ' · ' + rupees.format(total) +
      '</span><div class="order-history-links"><a class="text-link" href="track-order.html?order=' +
      encodeURIComponent(order.id) + '">Track order</a><button class="text-button" type="button" data-reorder-id="' +
      escapeHtml(order.id) + '">Order again</button></div></div></article>';
  }).join("");

  const addresses = readSavedAddresses();
  const addressList = document.querySelector("#account-addresses");
  const noAddresses = document.querySelector("#account-no-addresses");
  noAddresses.hidden = addresses.length > 0;
  addressList.innerHTML = addresses.map(function (address, index) {
    return '<article class="saved-address-card"><div class="saved-address-details"><strong>' + escapeHtml(address.name) +
      '</strong><span>' + escapeHtml(address.address) + ', ' + escapeHtml(address.city) +
      ' ' + escapeHtml(address.pincode) + '</span><span>' + escapeHtml(address.phone) +
      '</span></div><button class="text-button" type="button" data-remove-address="' + index +
      '" aria-label="Remove saved address">Remove</button></article>';
  }).join("");

  const favorites = readFavorites();
  const favoriteProducts = products.filter(function (product) {
    return favorites.indexOf(product.id) !== -1;
  });
  const favoritesGrid = document.querySelector("#account-favorites");
  const noFavorites = document.querySelector("#account-no-favorites");
  noFavorites.hidden = favoriteProducts.length > 0;
  favoritesGrid.innerHTML = favoriteProducts.map(function (product) {
    return renderProductCard(product, readCart(), favorites, true);
  }).join("");
}

function showSupportTicket(ticket) {
  const supportForm = document.querySelector("#support-form");
  if (!supportForm || !ticket || typeof ticket.id !== "string") {
    return;
  }

  supportForm.hidden = true;
  document.querySelector("#support-confirmation").hidden = false;
  document.querySelector("#support-ticket-number").textContent = ticket.id;
  document.querySelector("#support-ticket-topic").textContent =
    typeof ticket.topic === "string" ? ticket.topic : "General question";
  document.querySelector("#new-support-request").hidden = false;
}

function toggleFavorite(id) {
  const favorites = readFavorites();
  const nextFavorites = favorites.filter(function (favoriteId) { return favoriteId !== id; });
  const isRemoving = nextFavorites.length !== favorites.length;
  if (!isRemoving) {
    nextFavorites.push(id);
  }

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
    refreshApp();
    const message = document.querySelector(".favorite-message, .app-message");
    if (message) {
      const product = products.find(function (item) { return item.id === id; });
      message.textContent = product
        ? product.name + (isRemoving ? " removed from" : " added to") + " your favourites."
        : "";
    }
  } catch (error) {
    console.error("Could not save your favourites.", error);
    const message = document.querySelector(".favorite-message, .app-message");
    if (message) {
      message.textContent = "Your favourites could not be saved in this browser.";
    }
  }
}

function reorderOrder(id) {
  if (!requireDemoProfile("account.html")) {
    return;
  }

  const order = readOrders().find(function (item) { return item.id === id; });
  if (!order || !Array.isArray(order.items)) {
    return;
  }

  const cart = readCart();
  order.items.forEach(function (item) {
    if (!item || typeof item.id !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 ||
      !products.some(function (product) { return product.id === item.id; })) {
      return;
    }
    const line = cart.find(function (current) { return current.id === item.id; });
    if (line) {
      line.quantity += item.quantity;
    } else {
      cart.push({ id: item.id, quantity: item.quantity });
    }
  });

  if (saveCart(cart)) {
    window.location.href = "cart.html";
  }
}

function removeSavedAddress(index) {
  const addresses = readSavedAddresses();
  if (!Number.isInteger(index) || index < 0 || index >= addresses.length) {
    return;
  }
  addresses.splice(index, 1);
  try {
    localStorage.setItem(ADDRESS_KEY, JSON.stringify(addresses));
    renderAccountPage();
  } catch (error) {
    console.error("Could not remove the saved address.", error);
    document.querySelector("#account-message").textContent =
      "The saved address could not be removed from this browser.";
  }
}

function refreshApp() {
  if (!guardPageAccess()) {
    return;
  }

  const cart = readCart();
  updateCartCount(cart);
  updateAccountLinks();
  renderHomeMenu(cart);
  renderMenuPage(cart);
  renderCartPage(cart);
  renderCheckoutPage(cart);
  renderAccountPage();
  renderTrackingPage();
}

document.addEventListener("click", function (event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite-id]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favoriteId);
    return;
  }

  const reorderButton = event.target.closest("[data-reorder-id]");
  if (reorderButton) {
    reorderOrder(reorderButton.dataset.reorderId);
    return;
  }

  const removeAddressButton = event.target.closest("[data-remove-address]");
  if (removeAddressButton) {
    removeSavedAddress(Number(removeAddressButton.dataset.removeAddress));
    return;
  }

  const addButton = event.target.closest("[data-add-id]");
  if (addButton) {
    addToCart(addButton.dataset.addId);
    return;
  }

  const quantityButton = event.target.closest("[data-quantity-id]");
  if (quantityButton) {
    const id = quantityButton.dataset.quantityId;
    const currentQuantity = cartQuantity(id, readCart());
    setCartQuantity(id, currentQuantity + Number(quantityButton.dataset.delta));
    return;
  }

  const removeButton = event.target.closest("[data-remove-id]");
  if (removeButton) {
    setCartQuantity(removeButton.dataset.removeId, 0);
  }
});

document.querySelectorAll(".filter-button").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".filter-button").forEach(function (filter) {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    renderHomeMenu(readCart());
  });
});

document.querySelectorAll(".menu-category-filter").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".menu-category-filter").forEach(function (filter) {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    renderMenuPage(readCart());
  });
});

const menuSearch = document.querySelector("#menu-search");
if (menuSearch) {
  menuSearch.addEventListener("input", function () {
    renderMenuPage(readCart());
  });
}

const menuSort = document.querySelector("#menu-sort");
if (menuSort) {
  menuSort.addEventListener("change", function () {
    renderMenuPage(readCart());
  });
}

const couponButton = document.querySelector("#apply-coupon");
if (couponButton) {
  couponButton.addEventListener("click", function () {
    const couponInput = document.querySelector("#coupon-code");
    const couponMessage = document.querySelector("#coupon-message");
    const code = couponInput.value.trim().toUpperCase();
    if (code !== "WELCOME10") {
      couponMessage.textContent = "That code isn't valid. Try WELCOME10.";
      return;
    }

    try {
      localStorage.setItem(COUPON_KEY, code);
      couponMessage.textContent = "Welcome! 10% off has been applied.";
      renderTotals(readCart());
    } catch (error) {
      console.error("Could not save the offer.", error);
      couponMessage.textContent = "We couldn't save that offer. Please try again.";
    }
  });
}

const savedAddressSelect = document.querySelector("#saved-address");
if (savedAddressSelect) {
  savedAddressSelect.addEventListener("change", function () {
    const addressIndex = Number(savedAddressSelect.value);
    if (!savedAddressSelect.value || !Number.isInteger(addressIndex)) {
      return;
    }

    const address = readSavedAddresses()[addressIndex];
    if (!address) {
      return;
    }
    const form = document.querySelector("#checkout-form");
    form.elements.name.value = address.name;
    form.elements.phone.value = address.phone;
    form.elements.address.value = address.address;
    form.elements.city.value = address.city;
    form.elements.pincode.value = address.pincode;
    form.elements.notes.value = address.notes || "";
  });
}

const checkoutForm = document.querySelector("#checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!requireDemoProfile("checkout.html")) {
      return;
    }
    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      return;
    }

    const cart = readCart();
    if (cart.length === 0) {
      document.querySelector("#checkout-empty").hidden = false;
      checkoutForm.hidden = true;
      return;
    }

    const totals = getTotals(cart);
    const address = {
      name: checkoutForm.elements.name.value.trim(),
      phone: checkoutForm.elements.phone.value.trim(),
      address: checkoutForm.elements.address.value.trim(),
      city: checkoutForm.elements.city.value.trim(),
      pincode: checkoutForm.elements.pincode.value.trim(),
      notes: checkoutForm.elements.notes.value.trim()
    };
    const order = {
      id: "FF-" + Date.now().toString().slice(-8),
      name: address.name,
      payment: checkoutForm.elements.payment.value === "cod" ? "Cash on delivery" : "Online payment (demo only)",
      items: cart,
      total: totals.total,
      address: { city: address.city, pincode: address.pincode },
      createdAt: Date.now(),
      statusUpdatedAt: Date.now(),
      statusIndex: 0
    };

    try {
      if (document.querySelector("#save-address").checked) {
        const addresses = readSavedAddresses();
        const duplicate = addresses.some(function (savedAddress) {
          return savedAddress.address === address.address &&
            savedAddress.city === address.city && savedAddress.pincode === address.pincode;
        });
        if (!duplicate) {
          addresses.unshift(address);
          localStorage.setItem(ADDRESS_KEY, JSON.stringify(addresses.slice(0, 5)));
        }
      }

      const history = readOrderHistory();
      history.unshift(order);
      localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(COUPON_KEY);
    } catch (error) {
      console.error("Could not save the demo order.", error);
      document.querySelector("#checkout-message").textContent =
        "Your demo order could not be saved in this browser. Check storage settings and try again.";
      return;
    }

    window.location.href = "order-success.html";
  });
}

const profileForm = document.querySelector("#profile-form");
if (profileForm) {
  profileForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!profileForm.checkValidity()) {
      profileForm.reportValidity();
      return;
    }

    const profile = {
      name: profileForm.elements.name.value.trim(),
      email: profileForm.elements.email.value.trim().toLowerCase()
    };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      document.querySelector("#account-message").textContent =
        "Demo profile saved on this device. No password or real account was created.";
      const signInQuery = new URLSearchParams(window.location.search);
      const pendingProductId = signInQuery.get("add");
      if (products.some(function (product) { return product.id === pendingProductId; })) {
        const cart = readCart();
        if (!setCartQuantity(pendingProductId, cartQuantity(pendingProductId, cart) + 1)) {
          document.querySelector("#account-message").textContent =
            "Your demo profile was saved, but the item couldn't be added. Return to the menu and try again.";
          profileForm.reset();
          refreshApp();
          return;
        }
      }

      const returnTarget = getSafeProfileReturnTarget(signInQuery.get("return"));
      if (returnTarget) {
        window.location.href = returnTarget;
        return;
      }
      profileForm.reset();
      refreshApp();
    } catch (error) {
      console.error("Could not save the demo profile.", error);
      document.querySelector("#account-message").textContent =
        "The demo profile could not be saved in this browser.";
    }
  });
}

const signOutButton = document.querySelector("#sign-out");
if (signOutButton) {
  signOutButton.addEventListener("click", function () {
    try {
      localStorage.removeItem(PROFILE_KEY);
      document.querySelector("#account-message").textContent = "You are signed out of the demo profile.";
      refreshApp();
    } catch (error) {
      console.error("Could not sign out of the demo profile.", error);
      document.querySelector("#account-message").textContent =
        "The demo profile could not be cleared from this browser.";
    }
  });
}

const advanceTrackingButton = document.querySelector("#advance-tracking");
if (advanceTrackingButton) {
  advanceTrackingButton.addEventListener("click", function () {
    const requestedOrder = new URLSearchParams(window.location.search).get("order");
    const orders = readOrders();
    const order = requestedOrder
      ? orders.find(function (item) { return item.id === requestedOrder; })
      : orders[0];
    if (!order) {
      renderTrackingPage();
      return;
    }

    const currentStatus = Number.isInteger(order.statusIndex) ? order.statusIndex : 0;
    if (currentStatus >= trackingStatuses.length - 1) {
      renderTrackingPage();
      return;
    }
    order.statusIndex = currentStatus + 1;
    order.statusUpdatedAt = Date.now();
    try {
      localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(orders));
      const lastOrder = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
      if (lastOrder && lastOrder.id === order.id) {
        localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      }
      renderTrackingPage();
      renderAccountPage();
    } catch (error) {
      console.error("Could not update demo delivery tracking.", error);
      document.querySelector("#tracking-message").textContent =
        "The demo tracking status could not be saved in this browser.";
    }
  });
}

const trackingOrderSelect = document.querySelector("#tracking-order-select");
if (trackingOrderSelect) {
  trackingOrderSelect.addEventListener("change", function () {
    if (!trackingOrderSelect.value) {
      return;
    }
    window.location.href = "track-order.html?order=" + encodeURIComponent(trackingOrderSelect.value);
  });
}

const supportForm = document.querySelector("#support-form");
if (supportForm) {
  try {
    const savedTicket = JSON.parse(localStorage.getItem(SUPPORT_KEY) || "null");
    if (savedTicket && typeof savedTicket.id === "string") {
      showSupportTicket(savedTicket);
    }
  } catch (error) {
    console.error("Could not read the demo support request.", error);
  }

  try {
    const lastOrder = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
    if (lastOrder && typeof lastOrder.id === "string") {
      supportForm.elements.orderId.value = lastOrder.id;
    }
  } catch (error) {
    console.error("Could not read the latest demo order for support.", error);
  }

  supportForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!supportForm.checkValidity()) {
      supportForm.reportValidity();
      return;
    }

    const ticket = {
      id: "FFH-" + Date.now().toString().slice(-8),
      topic: supportForm.elements.topic.value,
      createdAt: Date.now()
    };
    try {
      localStorage.setItem(SUPPORT_KEY, JSON.stringify(ticket));
      supportForm.reset();
      showSupportTicket(ticket);
    } catch (error) {
      console.error("Could not save the demo support request.", error);
      document.querySelector("#support-message").textContent =
        "Your demo request could not be saved in this browser. Please try again.";
    }
  });
}

const newSupportRequestButton = document.querySelector("#new-support-request");
if (newSupportRequestButton) {
  newSupportRequestButton.addEventListener("click", function () {
    try {
      localStorage.removeItem(SUPPORT_KEY);
      document.querySelector("#support-confirmation").hidden = true;
      newSupportRequestButton.hidden = true;
      supportForm.hidden = false;
      supportForm.reset();
      supportForm.elements.name.focus();
    } catch (error) {
      console.error("Could not reset the demo support request.", error);
      document.querySelector("#support-message").textContent =
        "A new request could not be started in this browser.";
    }
  });
}

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formMessage = document.querySelector(".form-message");
    const customerName = contactForm.elements.name.value.trim();
    formMessage.textContent = "Thanks, " + customerName + "! This demo doesn't send messages yet.";
    contactForm.reset();
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

const currentYear = document.querySelector("#year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

window.addEventListener("pageshow", function (event) {
  if (event.persisted && guardPageAccess()) {
    refreshApp();
  }
});

if (guardPageAccess()) {
  renderOrderSuccess();
  refreshApp();
}

window.addEventListener("storage", function (event) {
  if ([STORAGE_KEY, PROFILE_KEY, ADDRESS_KEY, FAVORITES_KEY, ORDER_HISTORY_KEY, ORDER_KEY].includes(event.key)) {
    refreshApp();
  }
});
