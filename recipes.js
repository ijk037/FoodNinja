// FoodNinja Recipe Database (Expanded from RecipeNLG dataset)
const recipes = [
  {
    "id": 1,
    "title": "Vibrant Caprese Salad",
    "cuisine": "Italian",
    "prepTime": 10,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "2 ripe"
      },
      {
        "name": "mozzarella",
        "category": "Dairy",
        "amount": "150g"
      },
      {
        "name": "basil",
        "category": "Vegetables",
        "amount": "a handful of fresh leaves"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "2 tbsp"
      },
      {
        "name": "salt",
        "category": "Pantry",
        "amount": "to taste"
      }
    ],
    "instructions": [
      "Slice the tomatoes and mozzarella cheese into 1/4-inch thick rounds.",
      "Alternate tomato and mozzarella slices on a serving platter, tucking fresh basil leaves between them.",
      "Drizzle high-quality olive oil over the platter.",
      "Season with freshly ground black salt and black pepper just before serving."
    ],
    "tags": [
      "Healthy",
      "Fresh",
      "No Cook"
    ]
  },
  {
    "id": 2,
    "title": "Golden Banana Pancakes",
    "cuisine": "American",
    "prepTime": 15,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "banana",
        "category": "Fruits",
        "amount": "2 ripe"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "2 large"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "1/2 cup"
      },
      {
        "name": "flour",
        "category": "Pantry",
        "amount": "1 cup"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "2 tbsp"
      },
      {
        "name": "honey",
        "category": "Pantry",
        "amount": "for serving"
      }
    ],
    "instructions": [
      "In a bowl, mash the bananas using a fork until smooth.",
      "Whisk in the eggs and milk until fully combined.",
      "Gently stir in the flour until a smooth batter forms (do not overmix).",
      "Melt butter in a non-stick skillet over medium-low heat.",
      "Pour small rounds of batter and cook until bubbles form on top, then flip and cook until golden brown.",
      "Serve warm, drizzled with honey or maple syrup."
    ],
    "tags": [
      "Breakfast",
      "Sweet",
      "Kids Love"
    ]
  },
  {
    "id": 3,
    "title": "Rainbow Vegetable Stir-Fry",
    "cuisine": "Asian",
    "prepTime": 20,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "broccoli",
        "category": "Vegetables",
        "amount": "1 cup florets"
      },
      {
        "name": "carrot",
        "category": "Vegetables",
        "amount": "1 medium, sliced"
      },
      {
        "name": "bell pepper",
        "category": "Vegetables",
        "amount": "1 sliced"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "3 cloves, minced"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 small, diced"
      },
      {
        "name": "soy sauce",
        "category": "Pantry",
        "amount": "3 tbsp"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "1 tbsp"
      }
    ],
    "instructions": [
      "Heat olive oil in a large wok or skillet over high heat.",
      "Add garlic and onion, and stir-fry for 1 minute until fragrant.",
      "Toss in the carrots and broccoli, and cook for 3-4 minutes since they take longer.",
      "Add bell peppers and cook for another 2 minutes until tender-crisp.",
      "Drizzle soy sauce over the vegetables, toss well to glaze, and serve hot over rice or noodles."
    ],
    "tags": [
      "Vegan",
      "Gluten-Free",
      "Quick Meal"
    ]
  },
  {
    "id": 4,
    "title": "Creamy Broccoli Cheddar Soup",
    "cuisine": "French",
    "prepTime": 25,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1607532941433-304659e8198a?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "broccoli",
        "category": "Vegetables",
        "amount": "2 cups chopped"
      },
      {
        "name": "cheese",
        "category": "Dairy",
        "amount": "1.5 cups cheddar, shredded"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "2 cups"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1/2 chopped"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "3 tbsp"
      },
      {
        "name": "flour",
        "category": "Pantry",
        "amount": "3 tbsp"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "2 cloves, minced"
      }
    ],
    "instructions": [
      "Melt butter in a medium pot over medium heat. Sauté onion and garlic until translucent.",
      "Whisk in the flour and cook for 1-2 minutes to form a roux.",
      "Slowly pour in the milk while whisking constantly to prevent lumps.",
      "Add chopped broccoli. Cover and simmer on low for 10-15 minutes until broccoli is tender.",
      "Remove from heat, stir in cheddar cheese until melted and velvety, then season with salt and pepper."
    ],
    "tags": [
      "Cozy",
      "Rich",
      "Comfort Food"
    ]
  },
  {
    "id": 5,
    "title": "Avocado Sunny Toast",
    "cuisine": "American",
    "prepTime": 8,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "avocado",
        "category": "Fruits",
        "amount": "1 ripe"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "1 large"
      },
      {
        "name": "bread",
        "category": "Pantry",
        "amount": "2 slices"
      },
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "1/2 sliced"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "1 tsp"
      },
      {
        "name": "salt",
        "category": "Pantry",
        "amount": "to taste"
      }
    ],
    "instructions": [
      "Toast bread slices until golden and crisp.",
      "Mash avocado in a small bowl with a pinch of salt and olive oil.",
      "Fry the egg in a pan to your desired doneness (sunny-side up is recommended).",
      "Spread the mashed avocado onto the toasts, layer with tomato slices, and top with the fried egg."
    ],
    "tags": [
      "High Protein",
      "Breakfast",
      "Trending"
    ]
  },
  {
    "id": 6,
    "title": "Creamy Tomato Basil Soup",
    "cuisine": "Italian",
    "prepTime": 30,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1547592165-e1d17fed6005?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "4 large, canned or fresh"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "4 cloves, smashed"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 medium, chopped"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "1/2 cup (or heavy cream)"
      },
      {
        "name": "basil",
        "category": "Vegetables",
        "amount": "1/4 cup fresh leaves"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "2 tbsp"
      }
    ],
    "instructions": [
      "Melt butter in a large saucepan. Sauté onions and garlic until caramelized and sweet.",
      "Add tomatoes and their juices, simmering for 15 minutes.",
      "Tear in fresh basil leaves and blend the soup using an immersion blender until completely smooth.",
      "Return to low heat, pour in milk/cream slowly, stir to combine, and season with salt."
    ],
    "tags": [
      "Warm",
      "Vegetarian",
      "Classic"
    ]
  },
  {
    "id": 7,
    "title": "Rustic Garlic Butter Pasta",
    "cuisine": "Italian",
    "prepTime": 12,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "pasta",
        "category": "Pantry",
        "amount": "200g"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "5 cloves, thinly sliced"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "3 tbsp"
      },
      {
        "name": "cheese",
        "category": "Dairy",
        "amount": "1/4 cup grated parmesan"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "1 tbsp"
      }
    ],
    "instructions": [
      "Boil pasta in a pot of salted water according to package instructions until al dente.",
      "In a skillet, heat butter and olive oil over low heat. Add garlic slices and sauté slowly until golden and aromatic (do not burn).",
      "Drain pasta, reserving 1/4 cup of starchy pasta water.",
      "Toss the pasta into the garlic butter sauce along with the reserved water, tossing to coat.",
      "Top with plenty of grated cheese and black pepper before serving."
    ],
    "tags": [
      "Carbs",
      "Simple",
      "Late Night"
    ]
  },
  {
    "id": 8,
    "title": "Zesty Sautéed Chicken & Peppers",
    "cuisine": "Mexican",
    "prepTime": 20,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "chicken",
        "category": "Proteins",
        "amount": "300g breast, sliced"
      },
      {
        "name": "bell pepper",
        "category": "Vegetables",
        "amount": "2 mixed colors, sliced"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 medium, sliced"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "2 tbsp"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "2 cloves, minced"
      }
    ],
    "instructions": [
      "Heat olive oil in a large skillet. Add chicken strips and sauté until golden and cooked through.",
      "Remove chicken from the skillet and set aside.",
      "In the same skillet, add garlic, onion, and bell peppers. Stir-fry for 5 minutes until caramelized but crisp.",
      "Add chicken back to the skillet, toss together, season with salt and chili flakes, and serve hot."
    ],
    "tags": [
      "Keto",
      "High Protein",
      "Spicy"
    ]
  },
  {
    "id": 9,
    "title": "Classic French Omelette",
    "cuisine": "French",
    "prepTime": 10,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "3 large"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1.5 tbsp"
      },
      {
        "name": "cheese",
        "category": "Dairy",
        "amount": "2 tbsp shredded cheddar"
      },
      {
        "name": "salt",
        "category": "Pantry",
        "amount": "a pinch"
      }
    ],
    "instructions": [
      "Crack eggs into a bowl, season with a pinch of salt, and beat vigorously with a fork until perfectly uniform.",
      "Melt butter in a non-stick skillet over medium-low heat. Ensure butter coats the entire pan surface.",
      "Pour in eggs and stir constantly in a circular motion while shaking the pan, creating fine curds.",
      "When the egg is mostly set but still slightly runny on top, sprinkle cheddar cheese down the center.",
      "Gently roll the omelette into a cylinder shape and slide it onto a plate with the seam side down."
    ],
    "tags": [
      "High Protein",
      "Breakfast",
      "Quick"
    ]
  },
  {
    "id": 10,
    "title": "Honey-Drizzled Fruit Salad",
    "cuisine": "Global",
    "prepTime": 8,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "apple",
        "category": "Fruits",
        "amount": "1 cored and diced"
      },
      {
        "name": "banana",
        "category": "Fruits",
        "amount": "1 sliced"
      },
      {
        "name": "orange",
        "category": "Fruits",
        "amount": "1 segmented"
      },
      {
        "name": "honey",
        "category": "Pantry",
        "amount": "1.5 tbsp"
      }
    ],
    "instructions": [
      "Peel and chop the apple, banana, and orange into bite-sized pieces.",
      "Combine all fruit chunks in a mixing bowl.",
      "Drizzle warm honey over the fruit.",
      "Toss gently to coat and serve immediately or chill for 15 minutes before serving."
    ],
    "tags": [
      "Sweet",
      "Fresh",
      "Healthy"
    ]
  },
  {
    "id": 11,
    "title": "No-Bake Nut Cookies",
    "cuisine": "American",
    "prepTime": 12,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "brown sugar",
        "category": "Pantry",
        "amount": "1.5 cups"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "1/2 cup"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup"
      },
      {
        "name": "vanilla",
        "category": "Pantry",
        "amount": "1 tsp"
      },
      {
        "name": "nuts",
        "category": "Proteins",
        "amount": "1 cup chopped"
      }
    ],
    "instructions": [
      "In a heavy 2-quart saucepan, mix brown sugar, milk, and butter.",
      "Bring to a boil and let bubble for 2 minutes while stirring.",
      "Remove from heat and quickly stir in vanilla and chopped nuts.",
      "Drop by rounded teaspoonfuls onto wax paper and let cool until firm."
    ],
    "tags": [
      "Sweet",
      "No-Cook",
      "Quick"
    ]
  },
  {
    "id": 12,
    "title": "Jewell Ball's Chicken",
    "cuisine": "American",
    "prepTime": 180,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "beef",
        "category": "Proteins",
        "amount": "100g chipped beef"
      },
      {
        "name": "chicken",
        "category": "Proteins",
        "amount": "4 chicken breasts"
      },
      {
        "name": "cream of mushroom",
        "category": "Pantry",
        "amount": "1 can"
      },
      {
        "name": "sour cream",
        "category": "Dairy",
        "amount": "1 cup"
      }
    ],
    "instructions": [
      "Place chipped beef on the bottom of a greased baking dish.",
      "Lay chicken breasts on top of the beef bed.",
      "Mix the cream of mushroom soup and sour cream together in a bowl.",
      "Pour the cream mixture evenly over the chicken.",
      "Bake uncovered at 325°F (160°C) for 3 hours."
    ],
    "tags": [
      "High Protein",
      "Slow Cook",
      "Cozy"
    ]
  },
  {
    "id": 13,
    "title": "Creamy Corn Casserole",
    "cuisine": "American",
    "prepTime": 240,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "corn",
        "category": "Vegetables",
        "amount": "2 bags frozen corn"
      },
      {
        "name": "cheese",
        "category": "Dairy",
        "amount": "200g cream cheese"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "1 tsp garlic powder"
      }
    ],
    "instructions": [
      "In a slow cooker, combine the frozen corn, cream cheese, butter, and garlic powder.",
      "Cover and cook on low setting for 4 hours, or high setting for 2 hours.",
      "Stir thoroughly until cream cheese is completely incorporated.",
      "Serve warm as a comforting side dish."
    ],
    "tags": [
      "Vegetarian",
      "Creamy",
      "Slow Cooker"
    ]
  },
  {
    "id": 14,
    "title": "Chicken Funny Casserole",
    "cuisine": "American",
    "prepTime": 30,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "chicken",
        "category": "Proteins",
        "amount": "1 whole chicken, boiled"
      },
      {
        "name": "chicken gravy",
        "category": "Pantry",
        "amount": "1 can"
      },
      {
        "name": "cream of mushroom",
        "category": "Pantry",
        "amount": "1 can"
      }
    ],
    "instructions": [
      "Boil the chicken, then debone and shred into bite-sized pieces.",
      "Spread the chicken pieces evenly into the bottom of a greased baking pan.",
      "In a separate bowl, stir together the chicken gravy and cream of mushroom soup.",
      "Pour the gravy mixture over the chicken, cover, and bake at 350°F (175°C) until bubbling."
    ],
    "tags": [
      "Cozy",
      "Classic",
      "Simple"
    ]
  },
  {
    "id": 15,
    "title": "Reeses Chocolate Cups",
    "cuisine": "American",
    "prepTime": 20,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "peanut butter",
        "category": "Proteins",
        "amount": "1.5 cups"
      },
      {
        "name": "graham cracker crumbs",
        "category": "Pantry",
        "amount": "1 cup"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup, melted"
      },
      {
        "name": "sugar",
        "category": "Pantry",
        "amount": "1 cup powdered sugar"
      },
      {
        "name": "chocolate chips",
        "category": "Pantry",
        "amount": "1 cup"
      }
    ],
    "instructions": [
      "Melt the butter and combine with peanut butter, powdered sugar, and graham crumbs.",
      "Press the mixture firmly and evenly into a square baking dish.",
      "Melt the chocolate chips in the microwave or over a double boiler.",
      "Spread the melted chocolate smoothly over the peanut butter layer.",
      "Chill in the refrigerator for 2 hours before slicing into squares."
    ],
    "tags": [
      "Sweet",
      "No-Cook",
      "Kids Favorite"
    ]
  },
  {
    "id": 16,
    "title": "Cheeseburger Potato Soup",
    "cuisine": "American",
    "prepTime": 45,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1547592165-e1d17fed6005?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "potato",
        "category": "Vegetables",
        "amount": "4 large baking potatoes"
      },
      {
        "name": "beef",
        "category": "Proteins",
        "amount": "300g ground beef"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 medium, chopped"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "3 cups"
      },
      {
        "name": "cheese",
        "category": "Dairy",
        "amount": "2 cups shredded cheddar"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "3 tbsp"
      }
    ],
    "instructions": [
      "Wash potatoes, prick several times with a fork, and bake until soft, then scoop out the flesh.",
      "Brown the ground beef and chopped onion in a skillet until fully cooked; drain excess fat.",
      "Melt butter in a soup pot, whisk in flour, and slowly pour in milk to make a smooth base.",
      "Add mashed potato flesh, cooked beef, onion, and shredded cheddar cheese.",
      "Simmer on low heat until cheese is melted and soup is creamy."
    ],
    "tags": [
      "Soup",
      "Rich",
      "Warm"
    ]
  },
  {
    "id": 17,
    "title": "Rhubarb Coffee Cake",
    "cuisine": "French",
    "prepTime": 50,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "sugar",
        "category": "Pantry",
        "amount": "1.5 cups"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "1 large"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "1 cup buttermilk"
      },
      {
        "name": "flour",
        "category": "Pantry",
        "amount": "2 cups"
      },
      {
        "name": "rhubarb",
        "category": "Vegetables",
        "amount": "2 cups chopped"
      }
    ],
    "instructions": [
      "Cream the sugar and butter in a bowl until light and fluffy.",
      "Add the egg and beat thoroughly.",
      "Alternately add flour and buttermilk to the mixture, folding gently.",
      "Stir in the chopped rhubarb.",
      "Pour into a greased baking pan and bake at 350°F (175°C) for 40-45 minutes."
    ],
    "tags": [
      "French",
      "Cake",
      "Fruit-Style"
    ]
  },
  {
    "id": 18,
    "title": "Scalloped Sweet Corn",
    "cuisine": "American",
    "prepTime": 40,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "corn",
        "category": "Vegetables",
        "amount": "1 can cream-style corn, 1 can kernel corn"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "1 large, beaten"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/4 cup, melted"
      },
      {
        "name": "bread",
        "category": "Pantry",
        "amount": "1 cup crushed crackers"
      }
    ],
    "instructions": [
      "In a bowl, mix together both cans of corn, beaten egg, and melted butter.",
      "Stir in half of the crushed cracker crumbs.",
      "Pour the mixture into a greased baking dish and top with remaining cracker crumbs.",
      "Bake at 350°F (175°C) for 35 minutes until set and golden on top."
    ],
    "tags": [
      "Side Dish",
      "Quick",
      "Baked"
    ]
  },
  {
    "id": 19,
    "title": "Nolan's Pepper Steak",
    "cuisine": "American",
    "prepTime": 35,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "steak",
        "category": "Proteins",
        "amount": "400g steak strips"
      },
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "2 large, diced"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 large, sliced"
      },
      {
        "name": "bell pepper",
        "category": "Vegetables",
        "amount": "1 large, sliced"
      },
      {
        "name": "flour",
        "category": "Pantry",
        "amount": "2 tbsp"
      },
      {
        "name": "water",
        "category": "Pantry",
        "amount": "1/2 cup"
      }
    ],
    "instructions": [
      "Roll steak strips in flour to coat them.",
      "Brown the steak in a skillet over high heat, then transfer to a plate.",
      "Sauté sliced onions and bell peppers in the same skillet until translucent.",
      "Return steak to the skillet, add diced tomatoes, water, and seasonings.",
      "Cover and simmer on low for 20 minutes until meat is tender."
    ],
    "tags": [
      "High Protein",
      "Savory",
      "Classic"
    ]
  },
  {
    "id": 20,
    "title": "Millionaire Pie",
    "cuisine": "American",
    "prepTime": 15,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "pineapple",
        "category": "Fruits",
        "amount": "1 can crushed pineapple, drained"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "1 can sweetened condensed milk"
      },
      {
        "name": "lemon",
        "category": "Fruits",
        "amount": "juice of 2 lemons"
      },
      {
        "name": "pecan",
        "category": "Proteins",
        "amount": "1/2 cup chopped pecans"
      },
      {
        "name": "bread",
        "category": "Pantry",
        "amount": "1 graham cracker pie crust"
      }
    ],
    "instructions": [
      "In a large bowl, combine the drained pineapple, condensed milk, and lemon juice.",
      "Stir in the chopped pecans.",
      "Pour the creamy mixture into the graham cracker pie crust.",
      "Chill in the refrigerator for at least 4 hours before serving."
    ],
    "tags": [
      "No-Cook",
      "Dessert",
      "Sweet"
    ]
  },
  {
    "id": 21,
    "title": "Double Cherry Delight",
    "cuisine": "American",
    "prepTime": 20,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "cherry",
        "category": "Fruits",
        "amount": "1 can dark sweet pitted cherries"
      },
      {
        "name": "ginger ale",
        "category": "Pantry",
        "amount": "1 cup"
      },
      {
        "name": "gelatin",
        "category": "Pantry",
        "amount": "1 package cherry gelatin"
      },
      {
        "name": "marshmallows",
        "category": "Pantry",
        "amount": "1 cup mini marshmallows"
      }
    ],
    "instructions": [
      "Drain the cherries, measuring the syrup. Add enough water to syrup to make 1 cup; heat to boil.",
      "Dissolve gelatin in the hot syrup mixture, then stir in ginger ale.",
      "Chill until slightly thickened, then fold in cherries and mini marshmallows.",
      "Pour into molds and chill until firm."
    ],
    "tags": [
      "Sweet",
      "Cold Dessert",
      "Fruit-Style"
    ]
  },
  {
    "id": 22,
    "title": "Buckeye Peanut Candy",
    "cuisine": "American",
    "prepTime": 25,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "sugar",
        "category": "Pantry",
        "amount": "3 cups powdered sugar"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup, softened"
      },
      {
        "name": "peanut butter",
        "category": "Proteins",
        "amount": "1.5 cups"
      },
      {
        "name": "chocolate chips",
        "category": "Pantry",
        "amount": "1 cup"
      }
    ],
    "instructions": [
      "Thoroughly mix powdered sugar, butter, and peanut butter until dough forms.",
      "Roll dough into small 1-inch balls and place on a cookie sheet.",
      "Melt the chocolate chips in a double boiler.",
      "Dip each ball into melted chocolate using a toothpick, leaving a small circle of peanut butter showing on top.",
      "Cool on wax paper until set."
    ],
    "tags": [
      "No-Cook",
      "Sweet",
      "Peanut"
    ]
  },
  {
    "id": 23,
    "title": "Quick Barbecue Wings",
    "cuisine": "American",
    "prepTime": 25,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "chicken",
        "category": "Proteins",
        "amount": "500g chicken wings"
      },
      {
        "name": "flour",
        "category": "Pantry",
        "amount": "1/2 cup"
      },
      {
        "name": "barbecue sauce",
        "category": "Pantry",
        "amount": "1 cup"
      }
    ],
    "instructions": [
      "Clean the chicken wings and pat dry.",
      "Dredge each wing in flour until lightly coated.",
      "Deep fry or bake wings until completely cooked and crispy.",
      "Toss the hot wings in barbecue sauce and serve immediately."
    ],
    "tags": [
      "High Protein",
      "Snack",
      "Quick"
    ]
  },
  {
    "id": 24,
    "title": "Taco Salad Chip Dip",
    "cuisine": "Mexican",
    "prepTime": 15,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "sour cream",
        "category": "Dairy",
        "amount": "1 cup"
      },
      {
        "name": "cheese",
        "category": "Dairy",
        "amount": "1 package cream cheese, 1 cup cheddar shredded"
      },
      {
        "name": "beef",
        "category": "Proteins",
        "amount": "200g ground beef, cooked"
      },
      {
        "name": "lettuce",
        "category": "Vegetables",
        "amount": "1 cup shredded"
      },
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "1/2 cup diced"
      }
    ],
    "instructions": [
      "Mix sour cream and cream cheese together until smooth; spread into the bottom of a serving dish.",
      "Brown the ground beef with taco seasoning, drain, and layer on top of cream cheese.",
      "Layer shredded lettuce, diced tomatoes, and shredded cheddar cheese on top.",
      "Serve cold with tortilla chips."
    ],
    "tags": [
      "Mexican",
      "Dip",
      "Quick"
    ]
  },
  {
    "id": 25,
    "title": "Pink Stuff Frozen Dessert",
    "cuisine": "American",
    "prepTime": 10,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "cherry",
        "category": "Fruits",
        "amount": "1 can cherry pie filling"
      },
      {
        "name": "pineapple",
        "category": "Fruits",
        "amount": "1 can crushed pineapple, drained"
      },
      {
        "name": "milk",
        "category": "Dairy",
        "amount": "1 can sweetened condensed milk"
      }
    ],
    "instructions": [
      "In a large mixing bowl, stir together the cherry pie filling and crushed pineapple.",
      "Pour in the condensed milk and mix thoroughly.",
      "Pour into a shallow freezer-safe dish.",
      "Freeze for at least 4 hours before scooping and serving."
    ],
    "tags": [
      "Sweet",
      "Frozen",
      "Simple"
    ]
  },
  {
    "id": 26,
    "title": "Fresh Strawberry Pie",
    "cuisine": "American",
    "prepTime": 25,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "strawberry",
        "category": "Fruits",
        "amount": "3 cups fresh, cleaned strawberries"
      },
      {
        "name": "bread",
        "category": "Pantry",
        "amount": "1 baked pie shell"
      },
      {
        "name": "sugar",
        "category": "Pantry",
        "amount": "1 cup"
      },
      {
        "name": "cornstarch",
        "category": "Pantry",
        "amount": "3 tbsp"
      },
      {
        "name": "water",
        "category": "Pantry",
        "amount": "1 cup"
      }
    ],
    "instructions": [
      "Arrange the fresh strawberries inside the baked pie shell.",
      "In a saucepan, whisk sugar, cornstarch, and water together until smooth.",
      "Bring to a boil and cook, stirring constantly, until mixture is thick and clear.",
      "Pour the glaze evenly over the strawberries.",
      "Chill in refrigerator for 2 hours until glaze sets."
    ],
    "tags": [
      "Fruit-Style",
      "Sweet",
      "Pie"
    ]
  },
  {
    "id": 27,
    "title": "Easy German Chocolate Cake",
    "cuisine": "German",
    "prepTime": 40,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "chocolate chips",
        "category": "Pantry",
        "amount": "1 box chocolate cake mix"
      },
      {
        "name": "sour cream",
        "category": "Dairy",
        "amount": "1 cup"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "3 large"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup, melted"
      }
    ],
    "instructions": [
      "Combine the chocolate cake mix, sour cream, eggs, and melted butter in a bowl.",
      "Beat vigorously for 2 minutes until completely smooth.",
      "Pour batter into a greased cake pan.",
      "Bake at 350°F (175°C) for 30-35 minutes until a toothpick inserted in center comes out clean."
    ],
    "tags": [
      "Baking",
      "Chocolate",
      "Rich"
    ]
  },
  {
    "id": 28,
    "title": "Crunchy Broccoli Bacon Salad",
    "cuisine": "American",
    "prepTime": 15,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "broccoli",
        "category": "Vegetables",
        "amount": "3 cups chopped florets"
      },
      {
        "name": "bacon",
        "category": "Proteins",
        "amount": "1/2 cup cooked and crumbled"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1/4 cup chopped green onions"
      },
      {
        "name": "raisin",
        "category": "Fruits",
        "amount": "1/2 cup"
      },
      {
        "name": "honey",
        "category": "Pantry",
        "amount": "2 tbsp"
      }
    ],
    "instructions": [
      "Trim broccoli into bite-sized florets and place in a salad bowl.",
      "Add cooked, crumbled bacon, chopped green onions, and raisins.",
      "Whisk mayonnaise, sugar, and vinegar (or honey/lemon) to make a dressing.",
      "Pour dressing over salad, toss to coat, and chill for 1 hour before serving."
    ],
    "tags": [
      "Salad",
      "Fresh",
      "Savory"
    ]
  },
  {
    "id": 29,
    "title": "Strawberry Gelatin Salad",
    "cuisine": "American",
    "prepTime": 20,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "strawberry",
        "category": "Fruits",
        "amount": "2 cups sliced strawberries"
      },
      {
        "name": "pineapple",
        "category": "Fruits",
        "amount": "1 cup crushed, drained"
      },
      {
        "name": "banana",
        "category": "Fruits",
        "amount": "2 sliced"
      },
      {
        "name": "pecan",
        "category": "Proteins",
        "amount": "1/2 cup chopped"
      }
    ],
    "instructions": [
      "Dissolve strawberry gelatin package in boiling water.",
      "Stir in the frozen strawberries, crushed pineapple, sliced bananas, and chopped pecans.",
      "Pour the mixture into a glass dish.",
      "Chill in refrigerator for 3 hours until completely set."
    ],
    "tags": [
      "Fruit-Style",
      "Sweet",
      "Gelatin"
    ]
  },
  {
    "id": 30,
    "title": "Grandma Hanrath's Banana Bread",
    "cuisine": "American",
    "prepTime": 65,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "banana",
        "category": "Fruits",
        "amount": "3 mashed bananas"
      },
      {
        "name": "sugar",
        "category": "Pantry",
        "amount": "1 cup"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/2 cup, softened"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "2 large"
      },
      {
        "name": "flour",
        "category": "Pantry",
        "amount": "2 cups"
      }
    ],
    "instructions": [
      "Cream sugar and softened butter together in a mixing bowl.",
      "Add eggs one at a time, beating thoroughly after each addition.",
      "Stir in the mashed bananas.",
      "Gently fold in the flour, baking soda, and a pinch of salt until combined.",
      "Pour into a greased loaf pan and bake at 350°F (175°C) for 50-60 minutes."
    ],
    "tags": [
      "Baking",
      "Banana",
      "Classic"
    ]
  },
  {
    "id": 31,
    "title": "Chocolate Frango Mints",
    "cuisine": "American",
    "prepTime": 20,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "chocolate chips",
        "category": "Pantry",
        "amount": "1 cup"
      },
      {
        "name": "sour cream",
        "category": "Dairy",
        "amount": "1/2 cup"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "2 large"
      },
      {
        "name": "butter",
        "category": "Dairy",
        "amount": "1/4 cup"
      }
    ],
    "instructions": [
      "Melt butter and chocolate chips together in a double boiler.",
      "Stir in the sour cream and mint extract (if available).",
      "Beat in eggs one at a time until mixture is thick and smooth.",
      "Spoon into paper cup liners and chill in freezer for 2 hours until firm."
    ],
    "tags": [
      "Mint",
      "Chocolate",
      "No-Cook"
    ]
  },
  {
    "id": 32,
    "title": "Cuddy Farms Marinated Turkey",
    "cuisine": "American",
    "prepTime": 120,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "turkey",
        "category": "Proteins",
        "amount": "1 turkey breast"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "1/2 cup"
      },
      {
        "name": "soy sauce",
        "category": "Pantry",
        "amount": "1/2 cup"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "3 cloves, minced"
      }
    ],
    "instructions": [
      "In a bowl, whisk together the olive oil, soy sauce, and minced garlic.",
      "Place turkey breast in a zip-lock bag, pour marinade over it, and seal.",
      "Marinate in refrigerator for at least 2 hours (ideally overnight).",
      "Roast at 350°F (175°C) for 1 to 1.5 hours until internal temperature reaches 165°F."
    ],
    "tags": [
      "High Protein",
      "Dinner",
      "Marinated"
    ]
  },
  {
    "id": 33,
    "title": "Rustic Spaghetti Sauce",
    "cuisine": "Italian",
    "prepTime": 50,
    "difficulty": "Easy",
    "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "4 canned crushed tomatoes"
      },
      {
        "name": "olive oil",
        "category": "Pantry",
        "amount": "2 tbsp"
      },
      {
        "name": "garlic",
        "category": "Vegetables",
        "amount": "3 cloves, minced"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 small, finely chopped"
      }
    ],
    "instructions": [
      "Heat olive oil in a saucepan. Sauté minced garlic and chopped onion until soft and fragrant.",
      "Pour in the crushed tomatoes and add a pinch of salt and pepper.",
      "Simmer uncovered on low heat for 45 minutes, stirring occasionally.",
      "Stir in torn fresh basil leaves just before serving over pasta."
    ],
    "tags": [
      "Italian",
      "Sauce",
      "Classic"
    ]
  },
  {
    "id": 34,
    "title": "Prize-Winning Meat Loaf",
    "cuisine": "American",
    "prepTime": 70,
    "difficulty": "Medium",
    "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=80",
    "ingredients": [
      {
        "name": "beef",
        "category": "Proteins",
        "amount": "500g ground beef"
      },
      {
        "name": "tomato",
        "category": "Vegetables",
        "amount": "1/2 cup tomato juice or ketchup"
      },
      {
        "name": "egg",
        "category": "Proteins",
        "amount": "1 large, beaten"
      },
      {
        "name": "onion",
        "category": "Vegetables",
        "amount": "1 small, chopped"
      }
    ],
    "instructions": [
      "In a large bowl, mix together the ground beef, beaten egg, chopped onion, and dry oats (if available).",
      "Stir in half of the tomato juice.",
      "Press the mixture firmly into a greased loaf pan.",
      "Spread the remaining tomato juice on top of the loaf.",
      "Bake at 350°F (175°C) for 1 hour."
    ],
    "tags": [
      "High Protein",
      "Baked",
      "American"
    ]
  }
];

// Export so it can be loaded in browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { recipes };
}
