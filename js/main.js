var meals = [
    {
        title: "Grilled Chicken Breast",
        description:
            "Juicy grilled chicken breast seasoned with garlic, lemon and herbs.",
        level: "Easy",
        category: "Mediterranean",
        prepTime: 15,
        cookTime: 20,
        servings: 2,
        imgSrc: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
        imgAlt: "Grilled chicken breast with herbs and vegetables",
        reviews: { ratingAvg: 4.8, reviewsCount: 325 },
        ingredients: [
            "2 chicken breasts",
            "2 tbsp olive oil",
            "2 garlic cloves",
            "1 lemon",
            "1 tsp paprika",
            "Salt",
            "Black pepper",
            "Fresh parsley",
        ],
        instructions: [
            "Season chicken with olive oil, garlic, lemon and spices.",
            "Preheat a grill or skillet.",
            "Cook chicken for 7-10 minutes per side until fully cooked.",
            "Allow chicken to rest before slicing.",
            "Serve with rice or roasted vegetables.",
        ],
        nutrition: {
            calories: "350 kcal",
            protein: "42g",
            carbs: "8g",
            fat: "16g",
            fiber: "2g",
            sodium: "480mg",
        },
        tips: [
            "Marinate chicken for at least 30 minutes.",
            "Avoid overcooking.",
            "Serve with fresh salad.",
        ],
    },
    {
        title: "Chicken Alfredo Pasta",
        description:
            "Creamy fettuccine pasta with tender chicken and Parmesan sauce.",
        level: "Easy",
        category: "Italian",
        prepTime: 15,
        cookTime: 25,
        servings: 3,
        imgSrc: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800",
        imgAlt: "Creamy chicken Alfredo pasta with Parmesan",
        reviews: { ratingAvg: 4.9, reviewsCount: 412 },
        ingredients: [
            "300g fettuccine",
            "300g chicken breast",
            "1 cup heavy cream",
            "3 garlic cloves",
            "1/2 cup Parmesan",
            "2 tbsp butter",
            "Salt",
            "Black pepper",
        ],
        instructions: [
            "Cook pasta according to package instructions.",
            "Season and cook chicken until golden and fully cooked.",
            "Melt butter and sauté garlic.",
            "Add cream and simmer gently.",
            "Stir in Parmesan cheese.",
            "Add pasta and sliced chicken.",
            "Mix well and serve.",
        ],
        nutrition: {
            calories: "580 kcal",
            protein: "38g",
            carbs: "62g",
            fat: "23g",
            fiber: "3g",
            sodium: "690mg",
        },
        tips: [
            "Reserve pasta water for the sauce.",
            "Use freshly grated Parmesan.",
            "Don't overcook the chicken.",
        ],
    },
    {
        title: "Beef Kofta",
        description:
            "Middle Eastern grilled minced beef kebabs seasoned with aromatic herbs and spices.",
        level: "Intermediate",
        category: "Mediterranean",
        prepTime: 20,
        cookTime: 20,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
        imgAlt: "Grilled beef kofta kebabs with fresh vegetables",
        reviews: { ratingAvg: 4.8, reviewsCount: 286 },
        ingredients: [
            "500g ground beef",
            "1 onion",
            "2 tbsp chopped parsley",
            "1 tsp cumin",
            "1 tsp paprika",
            "1/2 tsp cinnamon",
            "Salt",
            "Black pepper",
        ],
        instructions: [
            "Finely grate the onion and squeeze out excess liquid.",
            "Mix beef with onion, parsley and spices.",
            "Shape mixture into long kebabs.",
            "Refrigerate for 15 minutes.",
            "Grill until browned and fully cooked.",
            "Serve with rice and tahini.",
        ],
        nutrition: {
            calories: "390 kcal",
            protein: "32g",
            carbs: "8g",
            fat: "25g",
            fiber: "2g",
            sodium: "520mg",
        },
        tips: [
            "Use beef with some fat for juiciness.",
            "Don't overmix the meat.",
            "Chill before grilling.",
        ],
    },
    {
        title: "Chicken Shawarma Plate",
        description:
            "Spiced Middle Eastern chicken served with rice, garlic sauce and fresh vegetables.",
        level: "Intermediate",
        category: "Mediterranean",
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800",
        imgAlt: "Chicken shawarma plate with rice and garlic sauce",
        reviews: { ratingAvg: 4.9, reviewsCount: 521 },
        ingredients: [
            "600g chicken thighs",
            "3 tbsp yogurt",
            "2 tbsp olive oil",
            "3 garlic cloves",
            "1 tsp cumin",
            "1 tsp paprika",
            "1/2 tsp turmeric",
            "Lemon juice",
            "Rice",
            "Garlic sauce",
        ],
        instructions: [
            "Mix yogurt, oil, garlic, lemon juice and spices.",
            "Coat chicken with marinade.",
            "Refrigerate for at least 1 hour.",
            "Cook chicken in a hot skillet until fully cooked.",
            "Slice chicken into strips.",
            "Serve over rice with garlic sauce and vegetables.",
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "39g",
            carbs: "48g",
            fat: "17g",
            fiber: "3g",
            sodium: "720mg",
        },
        tips: [
            "Marinate overnight for better flavor.",
            "Use chicken thighs for tenderness.",
            "Add pickles for extra flavor.",
        ],
    },
    {
        title: "Beef Burger",
        description:
            "Homemade juicy beef burger topped with cheddar, lettuce, tomato and special sauce.",
        level: "Easy",
        category: "American",
        prepTime: 15,
        cookTime: 15,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        imgAlt: "Juicy beef burger with cheddar cheese and lettuce",
        reviews: { ratingAvg: 4.8, reviewsCount: 487 },
        ingredients: [
            "500g ground beef",
            "4 burger buns",
            "4 cheddar slices",
            "1 tomato",
            "Lettuce leaves",
            "1 onion",
            "2 tbsp mayonnaise",
            "1 tbsp mustard",
            "Salt",
            "Black pepper",
        ],
        instructions: [
            "Shape beef into four patties.",
            "Season with salt and pepper.",
            "Cook patties in a hot skillet.",
            "Add cheese during the final minute.",
            "Toast burger buns.",
            "Spread mayonnaise and mustard on buns.",
            "Assemble burgers with vegetables and patties.",
        ],
        nutrition: {
            calories: "610 kcal",
            protein: "36g",
            carbs: "42g",
            fat: "32g",
            fiber: "3g",
            sodium: "850mg",
        },
        tips: [
            "Don't press patties while cooking.",
            "Use fresh ground beef.",
            "Toast buns for better texture.",
        ],
    },
    {
        title: "Grilled Salmon",
        description:
            "Fresh salmon fillets grilled with lemon, garlic and herbs.",
        level: "Easy",
        category: "Seafood",
        prepTime: 10,
        cookTime: 15,
        servings: 2,
        imgSrc: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
        imgAlt: "Grilled salmon fillet with lemon and herbs",
        reviews: { ratingAvg: 4.9, reviewsCount: 376 },
        ingredients: [
            "2 salmon fillets",
            "2 tbsp olive oil",
            "2 garlic cloves",
            "1 lemon",
            "Fresh dill",
            "Paprika",
            "Salt",
            "Black pepper",
        ],
        instructions: [
            "Pat salmon dry.",
            "Mix olive oil, garlic, lemon and seasonings.",
            "Brush salmon with the mixture.",
            "Heat grill to medium-high.",
            "Grill until salmon is cooked through.",
            "Serve with lemon wedges and vegetables.",
        ],
        nutrition: {
            calories: "410 kcal",
            protein: "42g",
            carbs: "3g",
            fat: "25g",
            fiber: "1g",
            sodium: "430mg",
        },
        tips: [
            "Don't overcook the salmon.",
            "Use fresh lemon juice.",
            "Serve with steamed vegetables.",
        ],
    },
    {
        title: "Chicken Fried Rice",
        description:
            "Asian-style fried rice with chicken, eggs and colorful vegetables.",
        level: "Easy",
        category: "Asian",
        prepTime: 15,
        cookTime: 15,
        servings: 3,
        imgSrc: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
        imgAlt: "Chicken fried rice with vegetables and scrambled eggs",
        reviews: { ratingAvg: 4.7, reviewsCount: 315 },
        ingredients: [
            "3 cups cooked rice",
            "250g chicken breast",
            "2 eggs",
            "1 carrot",
            "1/2 cup peas",
            "2 tbsp soy sauce",
            "2 garlic cloves",
            "Vegetable oil",
            "Spring onions",
        ],
        instructions: [
            "Cut chicken into small pieces.",
            "Cook chicken in a hot wok.",
            "Add garlic and vegetables.",
            "Push ingredients aside and scramble eggs.",
            "Add cooked rice and soy sauce.",
            "Stir-fry everything for 4 minutes.",
            "Garnish with spring onions.",
        ],
        nutrition: {
            calories: "430 kcal",
            protein: "30g",
            carbs: "54g",
            fat: "10g",
            fiber: "4g",
            sodium: "780mg",
        },
        tips: [
            "Use cold leftover rice.",
            "Cook over high heat.",
            "Avoid adding too much soy sauce.",
        ],
    },
    {
        title: "Beef Lasagna",
        description:
            "Traditional Italian baked pasta layered with minced beef, tomato sauce and cheese.",
        level: "Intermediate",
        category: "Italian",
        prepTime: 30,
        cookTime: 50,
        servings: 6,
        imgSrc: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800",
        imgAlt: "Baked beef lasagna with melted mozzarella cheese",
        reviews: { ratingAvg: 4.9, reviewsCount: 534 },
        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "1 onion",
            "2 cups tomato sauce",
            "2 cups béchamel sauce",
            "200g mozzarella",
            "100g Parmesan",
            "Olive oil",
            "Italian herbs",
        ],
        instructions: [
            "Cook onion and beef in olive oil.",
            "Add tomato sauce and herbs.",
            "Simmer meat sauce for 15 minutes.",
            "Spread béchamel in a baking dish.",
            "Layer pasta, meat sauce and cheese.",
            "Repeat layers and finish with cheese.",
            "Bake at 180°C for 40-45 minutes.",
            "Rest before slicing.",
        ],
        nutrition: {
            calories: "590 kcal",
            protein: "34g",
            carbs: "53g",
            fat: "27g",
            fiber: "4g",
            sodium: "920mg",
        },
        tips: [
            "Let lasagna rest before cutting.",
            "Don't overfill each layer.",
            "Cover with foil if the top browns too quickly.",
        ],
    },
    {
        title: "Shrimp Alfredo",
        description:
            "Creamy fettuccine pasta topped with juicy shrimp and Parmesan sauce.",
        level: "Intermediate",
        category: "Seafood",
        prepTime: 15,
        cookTime: 20,
        servings: 3,
        imgSrc: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800",
        imgAlt: "Shrimp Alfredo pasta with creamy Parmesan sauce",
        reviews: { ratingAvg: 4.8, reviewsCount: 284 },
        ingredients: [
            "300g fettuccine",
            "300g shrimp",
            "2 tbsp butter",
            "3 garlic cloves",
            "1 cup heavy cream",
            "1/2 cup Parmesan",
            "Salt",
            "Black pepper",
            "Fresh parsley",
        ],
        instructions: [
            "Cook pasta until al dente.",
            "Season shrimp with salt and pepper.",
            "Cook shrimp in butter.",
            "Add garlic and heavy cream.",
            "Stir in Parmesan cheese.",
            "Add pasta and toss until coated.",
            "Garnish with parsley.",
        ],
        nutrition: {
            calories: "570 kcal",
            protein: "35g",
            carbs: "62g",
            fat: "23g",
            fiber: "3g",
            sodium: "750mg",
        },
        tips: [
            "Avoid overcooking shrimp.",
            "Use freshly grated Parmesan.",
            "Reserve pasta water to adjust sauce.",
        ],
    },
    {
        title: "Chicken Fajitas",
        description:
            "Mexican-style chicken strips with sautéed bell peppers and onions.",
        level: "Easy",
        category: "American",
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=800",
        imgAlt: "Chicken fajitas with colorful bell peppers and tortillas",
        reviews: { ratingAvg: 4.8, reviewsCount: 298 },
        ingredients: [
            "500g chicken breast",
            "2 bell peppers",
            "1 onion",
            "2 tbsp olive oil",
            "1 tsp cumin",
            "1 tsp paprika",
            "1/2 tsp chili powder",
            "8 tortillas",
            "Lime juice",
        ],
        instructions: [
            "Slice chicken and vegetables into strips.",
            "Mix chicken with olive oil and spices.",
            "Cook chicken in a hot skillet.",
            "Add peppers and onion.",
            "Stir-fry until vegetables are tender.",
            "Finish with lime juice.",
            "Serve with warm tortillas.",
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "35g",
            carbs: "42g",
            fat: "13g",
            fiber: "4g",
            sodium: "620mg",
        },
        tips: [
            "Use a hot skillet.",
            "Don't overcrowd the pan.",
            "Serve with guacamole or sour cream.",
        ],
    },
    {
        title: "Mushroom Risotto",
        description:
            "Creamy Italian rice with sautéed mushrooms, butter and Parmesan.",
        level: "Intermediate",
        category: "Italian",
        prepTime: 10,
        cookTime: 35,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800",
        imgAlt: "Creamy mushroom risotto topped with Parmesan",
        reviews: { ratingAvg: 4.8, reviewsCount: 257 },
        ingredients: [
            "1.5 cups Arborio rice",
            "250g mushrooms",
            "1 onion",
            "2 garlic cloves",
            "4 cups vegetable broth",
            "1/2 cup white wine",
            "3 tbsp butter",
            "1/2 cup Parmesan",
            "Olive oil",
        ],
        instructions: [
            "Sauté onion and garlic in olive oil.",
            "Add mushrooms and cook until soft.",
            "Add Arborio rice and stir.",
            "Pour in white wine.",
            "Gradually add warm broth while stirring.",
            "Continue until rice is creamy and tender.",
            "Stir in butter and Parmesan.",
            "Serve immediately.",
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "12g",
            carbs: "65g",
            fat: "13g",
            fiber: "3g",
            sodium: "650mg",
        },
        tips: ["Keep broth warm.", "Add broth gradually.", "Use Arborio rice."],
    },
    {
        title: "Chicken Parmesan",
        description:
            "Crispy breaded chicken topped with marinara sauce and melted mozzarella.",
        level: "Intermediate",
        category: "Italian",
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800",
        imgAlt: "Chicken Parmesan with tomato sauce and melted mozzarella",
        reviews: { ratingAvg: 4.9, reviewsCount: 365 },
        ingredients: [
            "4 chicken breasts",
            "1 cup breadcrumbs",
            "2 eggs",
            "1/2 cup Parmesan",
            "1 cup tomato sauce",
            "200g mozzarella",
            "1 tsp Italian seasoning",
            "Olive oil",
        ],
        instructions: [
            "Flatten chicken breasts evenly.",
            "Dip chicken in beaten eggs.",
            "Coat with breadcrumbs and Parmesan.",
            "Pan-fry until golden.",
            "Place chicken in a baking dish.",
            "Top with tomato sauce and mozzarella.",
            "Bake at 190°C until fully cooked and cheese melts.",
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "42g",
            carbs: "25g",
            fat: "23g",
            fiber: "3g",
            sodium: "760mg",
        },
        tips: [
            "Flatten chicken for even cooking.",
            "Use fresh mozzarella.",
            "Serve with spaghetti.",
        ],
    },
    {
        title: "Grilled Beef Steak",
        description:
            "Tender beef steak cooked with garlic butter and served with roasted vegetables.",
        level: "Intermediate",
        category: "American",
        prepTime: 10,
        cookTime: 20,
        servings: 2,
        imgSrc: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800",
        imgAlt: "Grilled beef steak with vegetables and garlic butter",
        reviews: { ratingAvg: 4.9, reviewsCount: 451 },
        ingredients: [
            "2 beef steaks",
            "2 tbsp butter",
            "3 garlic cloves",
            "Fresh rosemary",
            "1 tbsp olive oil",
            "Salt",
            "Black pepper",
            "Roasted vegetables",
        ],
        instructions: [
            "Remove steaks from refrigerator before cooking.",
            "Season both sides with salt and pepper.",
            "Heat oil in a skillet.",
            "Sear steaks on both sides to desired doneness.",
            "Add butter, garlic and rosemary.",
            "Baste steaks with melted butter.",
            "Rest before slicing and serving.",
        ],
        nutrition: {
            calories: "540 kcal",
            protein: "45g",
            carbs: "8g",
            fat: "36g",
            fiber: "2g",
            sodium: "550mg",
        },
        tips: [
            "Use a meat thermometer.",
            "Rest steak before slicing.",
            "Choose a good-quality cut.",
        ],
    },
    {
        title: "Vegetable Stir Fry",
        description:
            "Colorful vegetables cooked in a savory garlic and soy sauce.",
        level: "Easy",
        category: "Asian",
        prepTime: 15,
        cookTime: 10,
        servings: 3,
        imgSrc: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
        imgAlt: "Colorful vegetable stir fry with broccoli and peppers",
        reviews: { ratingAvg: 4.6, reviewsCount: 176 },
        ingredients: [
            "1 broccoli head",
            "1 bell pepper",
            "1 carrot",
            "1 zucchini",
            "2 garlic cloves",
            "2 tbsp soy sauce",
            "1 tbsp sesame oil",
            "1 tsp honey",
            "Sesame seeds",
        ],
        instructions: [
            "Wash and chop vegetables.",
            "Heat sesame oil in a wok.",
            "Add garlic and stir briefly.",
            "Add vegetables and cook over high heat.",
            "Mix soy sauce and honey.",
            "Pour sauce over vegetables and toss.",
            "Serve with steamed rice.",
        ],
        nutrition: {
            calories: "190 kcal",
            protein: "6g",
            carbs: "28g",
            fat: "8g",
            fiber: "7g",
            sodium: "490mg",
        },
        tips: [
            "Cut vegetables evenly.",
            "Keep vegetables slightly crunchy.",
            "Use fresh vegetables.",
        ],
    },
    {
        title: "Seafood Paella",
        description:
            "Spanish rice with shrimp, mussels, squid and aromatic saffron.",
        level: "Intermediate",
        category: "Seafood",
        prepTime: 20,
        cookTime: 40,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800",
        imgAlt: "Spanish seafood paella with shrimp and mussels",
        reviews: { ratingAvg: 4.9, reviewsCount: 326 },
        ingredients: [
            "2 cups short-grain rice",
            "250g shrimp",
            "200g mussels",
            "150g squid",
            "1 onion",
            "1 bell pepper",
            "3 cups seafood stock",
            "Saffron",
            "2 tomatoes",
            "Olive oil",
            "Lemon",
        ],
        instructions: [
            "Heat olive oil in a wide pan.",
            "Sauté onion, pepper and tomatoes.",
            "Add rice and saffron.",
            "Pour in warm seafood stock.",
            "Arrange seafood over the rice.",
            "Simmer until rice is cooked.",
            "Rest for 5 minutes and serve with lemon.",
        ],
        nutrition: {
            calories: "490 kcal",
            protein: "32g",
            carbs: "67g",
            fat: "11g",
            fiber: "3g",
            sodium: "870mg",
        },
        tips: [
            "Use good-quality seafood stock.",
            "Avoid stirring once rice is added.",
            "Use short-grain rice.",
        ],
    },
    {
        title: "Chicken Biryani",
        description:
            "Fragrant Indian rice layered with spiced chicken, caramelized onions and fresh herbs.",
        level: "Intermediate",
        category: "Asian",
        prepTime: 25,
        cookTime: 45,
        servings: 5,
        imgSrc: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800",
        imgAlt: "Chicken biryani rice with aromatic spices and herbs",
        reviews: { ratingAvg: 4.9, reviewsCount: 498 },
        ingredients: [
            "500g chicken",
            "2 cups basmati rice",
            "2 onions",
            "1 cup yogurt",
            "2 tomatoes",
            "2 tbsp biryani spices",
            "Ginger garlic paste",
            "Fresh mint",
            "Fresh coriander",
            "Saffron",
        ],
        instructions: [
            "Wash and soak rice.",
            "Marinate chicken with yogurt and spices.",
            "Fry onions until golden.",
            "Cook chicken with tomatoes and marinade.",
            "Boil rice until partially cooked.",
            "Layer rice over chicken.",
            "Cover and cook on low heat until done.",
            "Garnish with mint and coriander.",
        ],
        nutrition: {
            calories: "560 kcal",
            protein: "34g",
            carbs: "72g",
            fat: "16g",
            fiber: "4g",
            sodium: "720mg",
        },
        tips: [
            "Use aged basmati rice.",
            "Don't overcook rice before layering.",
            "Allow the biryani to rest before serving.",
        ],
    },
    {
        title: "Greek Chicken Bowl",
        description:
            "Healthy Mediterranean bowl with grilled chicken, rice, cucumber and feta cheese.",
        level: "Easy",
        category: "Mediterranean",
        prepTime: 15,
        cookTime: 20,
        servings: 2,
        imgSrc: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
        imgAlt: "Mediterranean chicken bowl with fresh vegetables and rice",
        reviews: { ratingAvg: 4.7, reviewsCount: 218 },
        ingredients: [
            "2 chicken breasts",
            "2 cups cooked rice",
            "1 cucumber",
            "2 tomatoes",
            "1/2 red onion",
            "80g feta cheese",
            "2 tbsp olive oil",
            "Lemon juice",
            "Oregano",
        ],
        instructions: [
            "Season chicken with olive oil, lemon and oregano.",
            "Grill chicken until fully cooked.",
            "Prepare cucumber, tomatoes and onion.",
            "Divide rice into serving bowls.",
            "Add sliced chicken and vegetables.",
            "Top with feta cheese.",
            "Drizzle with lemon dressing.",
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "40g",
            carbs: "49g",
            fat: "15g",
            fiber: "4g",
            sodium: "590mg",
        },
        tips: [
            "Use fresh vegetables.",
            "Prepare the rice in advance.",
            "Add tzatziki for extra flavor.",
        ],
    },
    {
        title: "Fish and Chips",
        description:
            "Crispy battered white fish served with golden homemade fries.",
        level: "Intermediate",
        category: "Seafood",
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?w=800",
        imgAlt: "Crispy fish and chips with golden fries",
        reviews: { ratingAvg: 4.7, reviewsCount: 231 },
        ingredients: [
            "4 white fish fillets",
            "4 potatoes",
            "1 cup flour",
            "1/2 cup cold sparkling water",
            "1 tsp baking powder",
            "Salt",
            "Black pepper",
            "Vegetable oil",
            "Lemon wedges",
        ],
        instructions: [
            "Cut potatoes into thick chips.",
            "Fry potatoes until golden.",
            "Mix flour, baking powder and sparkling water.",
            "Season fish.",
            "Dip fish into batter.",
            "Fry until golden and fully cooked.",
            "Serve with chips and lemon.",
        ],
        nutrition: {
            calories: "560 kcal",
            protein: "32g",
            carbs: "58g",
            fat: "22g",
            fiber: "5g",
            sodium: "680mg",
        },
        tips: [
            "Keep batter cold.",
            "Dry fish before coating.",
            "Avoid overcrowding the fryer.",
        ],
    },
    {
        title: "Beef Tacos",
        description:
            "Mexican tacos filled with seasoned ground beef, fresh lettuce, tomatoes and cheese.",
        level: "Easy",
        category: "American",
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
        imgAlt: "Mexican beef tacos with lettuce, tomato and cheese",
        reviews: { ratingAvg: 4.6, reviewsCount: 289 },
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion",
            "2 garlic cloves",
            "1 tsp cumin",
            "1 tsp paprika",
            "Lettuce",
            "2 tomatoes",
            "100g cheddar cheese",
        ],
        instructions: [
            "Chop onion and garlic.",
            "Cook beef until browned.",
            "Add onion, garlic and spices.",
            "Simmer for 8 minutes.",
            "Warm taco shells.",
            "Fill shells with beef and toppings.",
            "Serve immediately.",
        ],
        nutrition: {
            calories: "490 kcal",
            protein: "29g",
            carbs: "38g",
            fat: "25g",
            fiber: "4g",
            sodium: "760mg",
        },
        tips: [
            "Drain excess fat from beef.",
            "Warm taco shells before serving.",
            "Add fresh lime juice.",
        ],
    },
    {
        title: "Chicken Teriyaki Bowl",
        description:
            "Japanese-inspired glazed chicken served with steamed rice and vegetables.",
        level: "Easy",
        category: "Asian",
        prepTime: 15,
        cookTime: 20,
        servings: 3,
        imgSrc: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
        imgAlt: "Teriyaki chicken rice bowl with vegetables and sesame seeds",
        reviews: { ratingAvg: 4.8, reviewsCount: 362 },
        ingredients: [
            "500g chicken thighs",
            "2 cups cooked rice",
            "1/4 cup soy sauce",
            "2 tbsp honey",
            "2 garlic cloves",
            "1 tsp ginger",
            "1 tbsp rice vinegar",
            "Broccoli",
            "Carrots",
            "Sesame seeds",
        ],
        instructions: [
            "Mix soy sauce, honey, garlic, ginger and vinegar.",
            "Cut chicken into bite-sized pieces.",
            "Cook chicken in a skillet until golden.",
            "Pour sauce over chicken.",
            "Simmer until sauce thickens and chicken is fully cooked.",
            "Prepare steamed rice and vegetables.",
            "Serve chicken over rice and garnish with sesame seeds.",
        ],
        nutrition: {
            calories: "510 kcal",
            protein: "38g",
            carbs: "62g",
            fat: "13g",
            fiber: "4g",
            sodium: "820mg",
        },
        tips: [
            "Use low-sodium soy sauce.",
            "Don't burn the honey.",
            "Add steamed broccoli for balance.",
        ],
    },
    {
        title: "Stuffed Bell Peppers",
        description:
            "Oven-baked bell peppers filled with seasoned beef, rice, tomato sauce and cheese.",
        level: "Intermediate",
        category: "Mediterranean",
        prepTime: 20,
        cookTime: 40,
        servings: 4,
        imgSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800",
        imgAlt: "Baked stuffed bell peppers with beef, rice and melted cheese",
        reviews: { ratingAvg: 4.7, reviewsCount: 194 },
        ingredients: [
            "4 large bell peppers",
            "300g ground beef",
            "1 cup cooked rice",
            "1 onion",
            "2 garlic cloves",
            "1 cup tomato sauce",
            "100g mozzarella",
            "1 tsp paprika",
            "Salt",
            "Black pepper",
        ],
        instructions: [
            "Cut the tops off peppers and remove seeds.",
            "Cook beef with onion and garlic.",
            "Add rice, tomato sauce and spices.",
            "Fill peppers with the mixture.",
            "Place in a baking dish.",
            "Top with mozzarella cheese.",
            "Bake at 190°C for 30-35 minutes until peppers are tender.",
        ],
        nutrition: {
            calories: "390 kcal",
            protein: "24g",
            carbs: "35g",
            fat: "17g",
            fiber: "5g",
            sodium: "620mg",
        },
        tips: [
            "Choose peppers that stand upright.",
            "Don't overfill the peppers.",
            "Cover with foil if cheese browns too quickly.",
        ],
    },
    {
        title: "Chicken Pesto Pasta",
        description:
            "Italian pasta tossed with grilled chicken, fresh basil pesto and Parmesan cheese.",
        level: "Easy",
        category: "Italian",
        prepTime: 10,
        cookTime: 20,
        servings: 3,
        imgSrc: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
        imgAlt: "Pesto pasta with grilled chicken and Parmesan",
        reviews: { ratingAvg: 4.8, reviewsCount: 302 },
        ingredients: [
            "300g penne pasta",
            "250g chicken breast",
            "1/2 cup basil pesto",
            "2 tbsp olive oil",
            "2 garlic cloves",
            "1/4 cup Parmesan",
            "Cherry tomatoes",
            "Salt",
            "Black pepper",
        ],
        instructions: [
            "Cook pasta until al dente.",
            "Season and grill chicken until fully cooked.",
            "Slice chicken into strips.",
            "Heat olive oil and sauté garlic.",
            "Add pesto and a little pasta water.",
            "Toss pasta with pesto sauce.",
            "Add chicken and cherry tomatoes.",
            "Finish with Parmesan.",
        ],
        nutrition: {
            calories: "540 kcal",
            protein: "37g",
            carbs: "58g",
            fat: "19g",
            fiber: "4g",
            sodium: "670mg",
        },
        tips: [
            "Use fresh basil pesto.",
            "Don't heat pesto excessively.",
            "Reserve pasta water for a smooth sauce.",
        ],
    },
];

var recipeImg = document.getElementById("recipeImg");
var ratingAvg = document.getElementById("ratingAvg");
var reviewsCount = document.getElementById("reviewsCount");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");
var level = document.getElementById("level");
var category = document.getElementById("category");
var title = document.getElementById("title");
var description = document.getElementById("description");

var timeWarning = document.getElementById("timeWarning");

var ingredients = document.getElementById("ingredients");
var instructions = document.getElementById("instructions");
var tips = document.getElementById("tips");

var calories = document.getElementById("calories");
var protein = document.getElementById("protein");
var carbs = document.getElementById("carbs");
var fat = document.getElementById("fat");
var fiber = document.getElementById("fiber");
var sodium = document.getElementById("sodium");

function generateRandomIndex() {
    return Math.floor(Math.random() * (meals.length - 1));
}

var randIndex;

function updateIngredients(ingredientsList = []) {
    var text = "";
    for (var i = 0; i < ingredientsList.length; i++) {
        text += `<li>
                    <div class="d-flex">
                        <div class="index rounded-circle fw-bold d-flex justify-content-center align-items-center">
                            ${i}
                        </div>
                        <span class="ingredient">${ingredientsList[i]}</span>
                    </div>
                </li>
                `;
    }
    ingredients.innerHTML = text;
}

function updateInstructions(instructionsList = []) {
    var text = "";
    for (var i = 0; i < instructionsList.length; i++) {
        text += `<div class="d-flex gap-3">
                    <div class="instruction-index rounded-4 fw-bold text-white d-flex align-items-center justify-content-center">
                        ${i}
                    </div>
                    <div class="pt-2">
                        <p class="instruction mb-0">
                            ${instructionsList[i]}
                        </p>
                    </div>
                </div>
            `;
    }
    instructions.innerHTML = text;
}

function setNutrition(nutrition = {}) {
    calories.textContent = nutrition["calories"] || "";
    protein.textContent = nutrition["protein"] || "";
    carbs.textContent = nutrition["carbs"] || "";
    fat.textContent = nutrition["fat"] || "";
    fiber.textContent = nutrition["fiber"] || "";
    sodium.textContent = nutrition["sodium"] || "";
}

function updateTips(tipsList = []) {
    var text = "";
    for (var i = 0; i < tipsList.length; i++) {
        text += `<div class="tip p-3 d-flex align-items-end">
                    <i class="fa-solid fa-circle-check mt-1"></i>
                    <p class="tip-content mb-0">
                        ${tipsList[i]}
                    </p>
                </div>
            `;
    }
    tips.innerHTML = text;
}

function displayMeal() {
    timeWarning.classList.add("d-none");
    randIndex = generateRandomIndex();
    var meal = meals[randIndex];

    title.textContent = meal["title"];
    description.textContent = meal["description"];

    recipeImg.src = meal["imgSrc"];
    recipeImg.alt = meal["imgAlt"];

    ratingAvg.textContent = meal["reviews"]["ratingAvg"];
    reviewsCount.textContent = meal["reviews"]["reviewsCount"];

    level.textContent = meal["level"];
    category.textContent = meal["category"];

    prepTime.textContent = meal["prepTime"];
    cookTime.textContent = meal["cookTime"];

    var totalTime = Number(meal["prepTime"]) + Number(meal["cookTime"]);
    if (totalTime > 45) {
        timeWarning.classList.remove("d-none");
    }
    servings.textContent = meal["servings"];

    updateIngredients(meal["ingredients"]);
    updateInstructions(meal["instructions"]);
    setNutrition(meal["nutrition"]);
    updateTips(meal["tips"]);
}

displayMeal();
