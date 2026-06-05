const ORDER_HANDLER_URL = "your google apps script deployment web app url here"; // Replace with your actual web app URL;
let orderingOpen = true;

const menuCategories = [
  {
    name: "Starters",
    items: [
      {
        name: "Alisan Platter (2 Persons)",
        description: "Rib, veg wonton, prawn toast, and chicken skewers.",
        price: 13.8,
      },
      {
        name: "1/4 Aromatic Duck",
        description: "",
        price: 13.8,
      },
      {
        name: "Spicy Bag",
        description: "Chicken with chilli chips.",
        price: 9.1,
      },
      {
        name: "Peking Spare Ribs",
        description: "",
        price: 7.8,
      },
      {
        name: "Duck Rolls (2 Pcs)",
        description: "",
        price: 6.7,
      },
      {
        name: "Chicken Cheese Rolls (2 Pcs)",
        description: "",
        price: 6,
      },
      {
        name: "Samosa (5 Pcs)",
        description: "",
        price: 6.7,
      },
      {
        name: "Crispy Wonton (8 Pcs)",
        description: "",
        price: 5.5,
      },
      {
        name: "Chilli & Salt Prawn",
        description: "",
        price: 7.2,
      },
      {
        name: "Chicken Skewered Satay (4 Pcs)",
        description: "",
        price: 7,
      },
      {
        name: "Thai Spicy Chicken Wings (6 Pcs)",
        description: "",
        price: 7,
      },
      {
        name: "Chilli & Salt Shredded Chicken",
        description: "",
        price: 7,
      },
      {
        name: "Salt & Pepper Squid",
        description: "",
        price: 7.2,
      },
      {
        name: "Meat Sung (2 Persons)",
        description: "Minced pork or chicken and crunchy vegetables on a bed of fried vermicelli noodles.",
        price: 12.8,
      },
      {
        name: "1/2 Aromatic Duck",
        description: "Duck marinated in oriental spices and braised for 24 hours, deep fried to perfection, served with cucumber, spring onions, a sweet hoisin sauce and pancakes.",
        price: 25.2,
      },
      {
        name: "BBQ Spare Ribs",
        description: "",
        price: 7.8,
      },
      {
        name: "Thai Rolls",
        description: "",
        price: 6.7,
      },
      {
        name: "Spring Rolls (2 Pcs)",
        description: "",
        price: 5.7,
      },
      {
        name: "Prawn Rolls (5 Pcs)",
        description: "",
        price: 6.7,
      },
      {
        name: "Chicken Balls (8 Pcs)",
        description: "",
        price: 8.2,
      },
      {
        name: "Prawn on Toast",
        description: "",
        price: 6.5,
      },
      {
        name: "Fried Prawn in Batter (5 Pcs)",
        description: "",
        price: 7.2,
      },
      {
        name: "Chilli & Salt Chicken Wings (6 Pcs)",
        description: "",
        price: 7,
      },
      {
        name: "Korean Chicken Wings (6 Pcs) (Sour & Spicy)",
        description: "",
        price: 7,
      },
      {
        name: "Thai Fish Cake",
        description: "",
        price: 7.2,
      },
      {
        name: "Korean Fried Chicken",
        description: "",
        price: 7,
      },
    ],
  },
  {
    name: "Soup",
    items: [
      {
        name: "Chicken Sweetcorn Soup",
        description: "",
        price: 5,
      },
      {
        name: "Chicken Mushroom Soup",
        description: "",
        price: 5,
      },
      {
        name: "Hot & Sour Soup",
        description: "",
        price: 6.2,
      },
      {
        name: "Chicken Noodles Soup",
        description: "",
        price: 5,
      },
      {
        name: "Thai Tom Yum Soup",
        description: "",
        price: 6.7,
      },
      {
        name: "Wonton Soup",
        description: "",
        price: 6.2,
      },
    ],
  },
  {
    name: "Special Thai Dishes",
    items: [
      {
        name: "Kaeng Deng (Thai Red Curry)",
        description: "Your meat preference is cooked with coconut milk and red curry paste, encapsulated with authentic Thai herbs and red chillies, making this dish vibrant and spicy.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Phad Tua Li Song (Thai Peanut Sauce)",
        description: "A look-like satay dish but milder on the plate. Incorporated with lemongrass and galangal, bringing you a highly aromatic dish.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Kaeng Par (Jungle Curry) (Mild Spicy)",
        description: "Another very well-known Thai dish, cooked with coconut milk and minimal spice, giving a very mild Thai attitude.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Phad Prik (King Prawns with Sweet Chili Paste)",
        description: "An exceptionally popular Thai dish. This is with a vibrant orange colour sauce, giving a sweet and spicy flavour, just as named. It's a Bangkok-style spicy.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Kaeng Panang (Panang Curry)",
        description: "Another very well-known Thai dish. Your meat preference is cooked similarly to red curry but less spicy.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Kaeng Khiao Wan (Thai Green Curry) (Mild Spicy)",
        description: "Your meat preference cooked similar to red curry but less spicy.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Pad Ga (Thai Hot Herb Sauce)",
        description: "A very well-known Thai dish mildly spiced with a sense of sweetness presents you with a first-class, aromatic, saucy Thai dish.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Kaeng Daeng Kae (Traditional Lamb Curry)",
        description: "Diced lamb slow-cooked with coconut milk, potato, lemongrass, galangal, shallot, and Thai curry paste.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 14 },
              { name: "Chips", price: 14 },
              { name: "Fried Rice", price: 14.8 },
              { name: "Noodles", price: 15.5 },
            ],
          },
        ],
      },
      {
        name: "Massaman Curry (Hot Spicy)",
        description: "It's Bangkok-style spicy. Massaman curry paste with coconut milk and vegetables.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Pad Krapow Gai (Thai Chilli Basil Sauce) (Hot Spicy)",
        description: "Stir-fried minced pork or chicken with mixed vegetables in fresh chilli basil sauce, crispy rice noodles on the base. Straight from the wok.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12.2 },
              { name: "Chicken", price: 12.7 },
              { name: "Beef", price: 12.7 },
              { name: "Prawn", price: 13.7 },
              { name: "House Special", price: 13.5 },
              { name: "Duck", price: 14.2 },
              { name: "Fillet Beef", price: 17.5 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Straight From Wok",
    items: [
      {
        name: "Alisan Aromatic Chicken",
        description: "Fried chicken and potatoes in light batter, tossed in special sweet and sour sauce.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.4 },
              { name: "Chips", price: 12.4 },
              { name: "Fried Rice", price: 13.2 },
              { name: "Noodles", price: 13.9 },
            ],
          },
        ],
      },
      {
        name: "Amber Fire Fillet Steak (Extra Spicy)",
        description: "",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 17 },
              { name: "Chips", price: 17 },
              { name: "Fried Rice", price: 17.8 },
              { name: "Noodles", price: 18.5 },
            ],
          },
        ],
      },
      {
        name: "Amber Fire Shredded Beef (Extra Spicy)",
        description: "Fillet of shredded beef marinated in hot tomato chilli Szechuan-style sauce, stir-fried with julienne of peppers and fresh chillies.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 13.2 },
              { name: "Chips", price: 13.2 },
              { name: "Fried Rice", price: 14 },
              { name: "Noodles", price: 14.7 },
            ],
          },
        ],
      },
      {
        name: "House Special Roast Duck Hot Pot",
        description: "A medley of roast duck, Cantonese chicken, prawns, and Chinese vegetables stir-fried in a sweet hot sauce with a hint of chillies.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.3 },
              { name: "Chips", price: 12.3 },
              { name: "Fried Rice", price: 13.1 },
              { name: "Noodles", price: 13.8 },
            ],
          },
        ],
      },
      {
        name: "General Tso’s Chicken",
        description: "Chunky chicken morsels, deep fried in a light batter, and served in Chinese vinegar, sweet and gently spicy sauce.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.4 },
              { name: "Chips", price: 12.4 },
              { name: "Fried Rice", price: 13.2 },
              { name: "Noodles", price: 13.9 },
            ],
          },
        ],
      },
      {
        name: "Shredded Chicken Peking Sauce",
        description: "",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.4 },
              { name: "Chips", price: 12.4 },
              { name: "Fried Rice", price: 13.2 },
              { name: "Noodles", price: 13.9 },
            ],
          },
        ],
      },
      {
        name: "Korean Fried Chicken (L)",
        description: "",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.5 },
              { name: "Chips", price: 12.5 },
              { name: "Fried Rice", price: 13.3 },
              { name: "Noodles", price: 14 },
            ],
          },
        ],
      },
      {
        name: "Alisan Aromatic Pork",
        description: "Fried pork and potatoes in light batter, tossed in special sweet and sour sauce.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 11.3 },
              { name: "Chips", price: 11.3 },
              { name: "Fried Rice", price: 12.1 },
              { name: "Noodles", price: 12.8 },
            ],
          },
        ],
      },
      {
        name: "Amber Fire Shredded Chicken (Extra Spicy)",
        description: "Fillet of shredded chicken marinated in hot tomato chilli Szechuan-style sauce, stir-fried with julienne of peppers and fresh chillies.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 13.2 },
              { name: "Chips", price: 13.2 },
              { name: "Fried Rice", price: 14 },
              { name: "Noodles", price: 14.7 },
            ],
          },
        ],
      },
      {
        name: "Rainbow Fillet Beef",
        description: "Fillet of beef in Chinese soya and oyster sauce, stir-fried with sweetcorn, onion, green and red pepper.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 16.5 },
              { name: "Chips", price: 16.5 },
              { name: "Fried Rice", price: 17.3 },
              { name: "Noodles", price: 18 },
            ],
          },
        ],
      },
      {
        name: "Thai Chicken Style",
        description: "Sweet, sour, and hot bean sauce.",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.4 },
              { name: "Chips", price: 12.4 },
              { name: "Fried Rice", price: 13.2 },
              { name: "Noodles", price: 13.9 },
            ],
          },
        ],
      },
      {
        name: "Chilli & Salt Shred Chicken (L)",
        description: "",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 12.5 },
              { name: "Chips", price: 12.5 },
              { name: "Fried Rice", price: 13.3 },
              { name: "Noodles", price: 14 },
            ],
          },
        ],
      },
      {
        name: "Chilli & Salt Prawns (L)",
        description: "",
        optionGroups: [
          {
            label: "Side",
            options: [
              { name: "Boiled Rice", price: 13.2 },
              { name: "Chips", price: 13.2 },
              { name: "Fried Rice", price: 14 },
              { name: "Noodles", price: 14.7 },
            ],
          },
        ],
      },

      {
        name: "Sweet & Sour Style",
        description: "Deep-fried in light batter.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Malaysian Curry Style",
        description: "Hot and spicy curry.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Stir Fry with Black Bean",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Stir Fry with Canpoy Sauce",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Sizzling Special Szechuan Dishes",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Chop Suey Style",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Malaysian Style Satay",
        description: "Stir-fried mixed vegetables in satay sauce.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Stir Fry with Cantonese Style",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Stir Fry with Black Pepper Sauce",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Stir Fry with Hot Szechuan Sauce",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Ginger & Spring Onion Style",
        description: "",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Vegetable", price: 12 },
              { name: "Chicken", price: 12.4 },
              { name: "Beef", price: 12.4 },
              { name: "Duck", price: 15 },
              { name: "House Special", price: 14.8 },
              { name: "Prawn", price: 14.8 },
              { name: "Beef Fillet", price: 17 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Japanese Yakitori",
        description: "Stir-fried mix veg, served with special Japanese sake, mirin soya sauce.",
        optionGroups: [
          {
            label: "Protein",
            options: [
              { name: "Chicken", price: 13.2 },
              { name: "Prawn", price: 13.7 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
      {
        name: "Crispy Roast Duck",
        description: "Served with the choice of sauce.",
        optionGroups: [
          {
            label: "Sauce",
            options: [
              { name: "Sweet & Sour Sauce", price: 14.4 },
              { name: "BBQ Sauce", price: 14.4 },
              { name: "Plum Sauce", price: 14.4 },
              { name: "Orange Sauce", price: 14.4 },
            ],
          },
          {
            label: "Side",
            options: [
              { name: "Boiled Rice" },
              { name: "Chips" },
              { name: "Fried Rice", priceModifier: 0.8 },
              { name: "Noodles", priceModifier: 1.5 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Vegetarian Dishes",
    items: [
      {
        name: "Vegetable Curry",
        description: "",
        price: 12,
      },
      {
        name: "Vegetable Chop Suey",
        description: "",
        price: 11.7,
      },
      {
        name: "Vegetable Chow Mein",
        description: "",
        price: 11.7,
      },
      {
        name: "Vegetable Satay",
        description: "",
        price: 11.7,
      },
      {
        name: "Vegetable Fried Rice",
        description: "",
        price: 11.7,
      },
    ],
  },
  {
    name: "Fried Rice",
    items: [
      {
        name: "Chicken Fried Rice",
        description: "",
        price: 13,
      },
      {
        name: "Singaporean Fried Rice (Mild Spicy)",
        description: "",
        price: 13,
      },
      {
        name: "Nasi Goreng (Mild Spicy)",
        description: "A popular Thai dish, stir-fried chicken, prawn, and mixed vegetables in fried rice.",
        price: 13,
      },
      {
        name: "Beef Fried Rice",
        description: "",
        price: 13,
      },
      {
        name: "Thai Fried Rice (Mild Spicy)",
        description: "Spicy fried rice with egg, mixed vegetables, chicken, and prawns in chilli curry paste sauce.",
        price: 13,
      },
      {
        name: "Korean Fried Rice (Mild Spicy)",
        description: "Chicken and prawn wok-fried with mixed vegetables in Korean hot spicy sauce.",
        price: 13,
      },
    ],
  },
  {
    name: "Noodles",
    items: [
      {
        name: "Chicken Chow Mein",
        description: "",
        price: 13,
      },
      {
        name: "Singaporean Noodles (Hot Spicy)",
        description: "",
        price: 13,
      },
      {
        name: "Japanese Yakisoba Noodles",
        description: "Chicken and prawn wok fried with fresh Japanese egg noodles and mixed vegetables in yakisoba sauce.",
        price: 13,
      },
      {
        name: "Korean Udon Noodles (Mild Spicy)",
        description: "Chicken and prawn wok fried with mixed vegetables in Korean hot spicy sauce.",
        price: 13,
      },
      {
        name: "Beef Chow Mein",
        description: "",
        price: 13,
      },
      {
        name: "Pad Thai Noodles",
        description: "Pad Thai has a fascinating flavour and texture. It's made with rice noodles and considered one of the national dishes of Thailand. Served with crushed peanuts and a piece of lime on top.",
        price: 13,
      },
      {
        name: "Mee Goreng",
        description: "Chicken and prawn wok fried with fresh egg noodles in our homemade sweet, sour, and spicy sauce.",
        price: 13,
      },
    ],
  },
  {
    name: "Side Orders",
    items: [
      {
        name: "Egg Fried Rice",
        description: "",
        price: 4.2,
      },
      {
        name: "Fried Soft Noodles",
        description: "",
        price: 5,
      },
      {
        name: "French Fries (Large)",
        description: "",
        price: 7.2,
      },
      {
        name: "Onion Rings",
        description: "",
        price: 4.2,
      },
      {
        name: "Choice of Sauce (Small)",
        description: "",
        price: 1.7,
      },
      {
        name: "Prawn Crackers",
        description: "",
        price: 2,
      },
      {
        name: "3 in 1 (Curry, Rice & Chips)",
        description: "",
        price: 5.7,
      },
      {
        name: "Boiled Rice",
        description: "",
        price: 4,
      },
      {
        name: "French Fries",
        description: "",
        price: 4,
      },
      {
        name: "Chilli Chips",
        description: "",
        price: 5,
      },
      {
        name: "Fried Mushroom",
        description: "",
        price: 5.7,
      },
      {
        name: "Choice of Sauce (Large)",
        description: "",
        price: 3.2,
      },
      {
        name: "2 in 1 (Curry & Chips)",
        description: "",
        price: 4.7,
      },
      {
        name: "4 in 1 (Curry, Rice, Chicken or Beef & Chips)",
        description: "",
        price: 6.7,
      },
    ],
  },
  {
    name: "Drinks",
    items: [
      {
        name: "Coca-Cola Original Taste 330ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 2.65,
      },
      {
        name: "Diet Coke 330ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 2.65,
      },
      {
        name: "Club Orange 330ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 2.65,
      },
      {
        name: "Coca-Cola Zero Sugar 500ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 3.35,
      },
      {
        name: "Sprite Lemon-Lime 500ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 3.35,
      },
      {
        name: "Still Water 500ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 2.15,
      },
      {
        name: "Coca-Cola Zero Sugar 330ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 2.65,
      },
      {
        name: "Sprite Lemon-Lime 330ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 2.65,
      },
      {
        name: "Coca-Cola Original Taste 500ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 3.35,
      },
      {
        name: "Diet Coke 500ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 3.35,
      },
      {
        name: "Club Orange 500ml",
        description: "Includes €0.15 deposit surcharge.",
        price: 3.35,
      },
    ],
  },
];

let cart = [];

function formatPrice(price) {
  return `€${Number(price).toFixed(2)}`;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getSelectedOption(item, itemId) {
  if (!item.options || item.options.length === 0) {
    return null;
  }

  const select = document.getElementById(`${itemId}-option`);
  return item.options[Number(select.value)];
}

function getSelectedOptionGroups(item, itemId) {
  if (!item.optionGroups || item.optionGroups.length === 0) {
    return [];
  }

  return item.optionGroups.map((group, groupIndex) => {
    const select = document.getElementById(`${itemId}-group-${groupIndex}`);
    return {
      label: group.label,
      option: group.options[Number(select.value)],
    };
  });
}

function getDefaultSelections(item) {
  if (item.optionGroups && item.optionGroups.length > 0) {
    return item.optionGroups.map((group) => ({
      label: group.label,
      option: group.options[0],
    }));
  }

  return item.options?.[0] || null;
}

function getItemPrice(item, selectedOptions) {
  if (Array.isArray(selectedOptions)) {
    return selectedOptions.reduce((total, selection) => {
      const option = selection.option;

      if (option.price !== undefined) {
        return Number(option.price) + Number(option.priceModifier || 0);
      }

      return total + Number(option.priceModifier || 0);
    }, Number(item.price || 0));
  }

  return selectedOptions ? selectedOptions.price : item.price;
}

function getCartItemName(item, selectedOptions) {
  if (Array.isArray(selectedOptions) && selectedOptions.length > 0) {
    const optionText = selectedOptions
      .map((selection) => `${selection.label}: ${selection.option.name}`)
      .join(", ");

    return `${item.name} (${optionText})`;
  }

  return selectedOptions ? `${item.name} (${selectedOptions.name})` : item.name;
}

function renderCategoryNav() {
  const nav = document.getElementById("categoryNav");
  nav.innerHTML = "";

  menuCategories.forEach((category) => {
    const link = document.createElement("a");
    link.href = `#${slugify(category.name)}`;
    link.textContent = category.name;
    nav.appendChild(link);
  });
}

function renderMenu() {
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  menuCategories.forEach((category, categoryIndex) => {
    const section = document.createElement("section");
    section.className = "menu-category";
    section.id = slugify(category.name);

    const heading = document.createElement("h3");
    heading.textContent = category.name;
    section.appendChild(heading);

    const items = document.createElement("div");
    items.className = "menu-items";

    category.items.forEach((item, itemIndex) => {
      const itemId = `item-${categoryIndex}-${itemIndex}`;
      const card = document.createElement("article");
      card.className = "menu-item";

      const info = document.createElement("div");
      info.className = "menu-item-info";

      const titleRow = document.createElement("div");
      titleRow.className = "menu-item-title";

      const name = document.createElement("h4");
      name.textContent = item.name;

      const price = document.createElement("span");
      price.id = `${itemId}-price`;
      price.textContent = formatPrice(getItemPrice(item, getDefaultSelections(item)));

      titleRow.append(name, price);
      info.appendChild(titleRow);

      if (item.description) {
        const description = document.createElement("p");
        description.textContent = item.description;
        info.appendChild(description);
      }

      const controls = document.createElement("div");
      controls.className = "menu-item-controls";

      if (item.optionGroups && item.optionGroups.length > 0) {
        item.optionGroups.forEach((group, groupIndex) => {
          const label = document.createElement("label");
          label.textContent = group.label;

          const select = document.createElement("select");
          select.id = `${itemId}-group-${groupIndex}`;
          select.setAttribute("aria-label", `${item.name} ${group.label}`);

          group.options.forEach((option, optionIndex) => {
            const optionElement = document.createElement("option");
            optionElement.value = optionIndex;

            const extraPrice = option.priceModifier ? ` + ${formatPrice(option.priceModifier)}` : "";
            const priceText = option.price !== undefined ? ` - ${formatPrice(option.price)}` : extraPrice;
            optionElement.textContent = `${option.name}${priceText}`;

            select.appendChild(optionElement);
          });

          select.addEventListener("change", () => {
            const selectedOptions = getSelectedOptionGroups(item, itemId);
            price.textContent = formatPrice(getItemPrice(item, selectedOptions));
          });

          label.appendChild(select);
          controls.appendChild(label);
        });
      } else if (item.options && item.options.length > 0) {
        const label = document.createElement("label");
        label.textContent = "Option";

        const select = document.createElement("select");
        select.id = `${itemId}-option`;
        select.setAttribute("aria-label", `${item.name} option`);

        item.options.forEach((option, optionIndex) => {
          const optionElement = document.createElement("option");
          optionElement.value = optionIndex;
          optionElement.textContent = `${option.name} - ${formatPrice(option.price)}`;
          select.appendChild(optionElement);
        });

        select.addEventListener("change", () => {
          const selectedOption = getSelectedOption(item, itemId);
          price.textContent = formatPrice(getItemPrice(item, selectedOption));
        });

        label.appendChild(select);
        controls.appendChild(label);
      }

      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Add";
      button.className = "add-button";
      button.disabled = !orderingOpen;
      button.addEventListener("click", () => {
        if (!orderingOpen) {
          setFormStatus("Online ordering is currently closed.", "warning");
          return;
        }

        const selectedOptions = item.optionGroups
          ? getSelectedOptionGroups(item, itemId)
          : getSelectedOption(item, itemId);

        addToCart(item, selectedOptions);
      });

      controls.appendChild(button);
      card.append(info, controls);
      items.appendChild(card);
    });

    section.appendChild(items);
    menu.appendChild(section);
  });
}

function addToCart(item, selectedOption = null) {
  const name = getCartItemName(item, selectedOption);
  const price = getItemPrice(item, selectedOption);
  const existing = cart.find((cartItem) => cartItem.name === name && cartItem.price === price);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name,
      price,
      qty: 1,
    });
  }

  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cart");
  const emptyCart = document.getElementById("emptyCart");
  cartList.innerHTML = "";

  let total = calculateCartTotal();

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "cart-item";

    const itemText = document.createElement("span");
    itemText.textContent = `${item.qty} x ${item.name} - ${formatPrice(item.price * item.qty)}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.className = "remove-button";
    removeButton.addEventListener("click", () => removeFromCart(index));

    li.append(itemText, removeButton);
    cartList.appendChild(li);
  });

  emptyCart.hidden = cart.length > 0;
  document.getElementById("total").textContent = `Total: ${formatPrice(total)}`;
}

function calculateCartTotal(items = cart) {
  return items.reduce((total, item) => total + item.price * item.qty, 0);
}

function generateOrderNumber() {
  const now = new Date();
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  const timePart = [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0"),
  ].join("");
  const randomPart = Math.floor(Math.random() * 1000).toString().padStart(3, "0");

  return `AO-${datePart}-${timePart}-${randomPart}`;
}

function setFormStatus(message, type = "info") {
  const formStatus = document.getElementById("formStatus");
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
  formStatus.hidden = false;
}

function clearFormStatus() {
  const formStatus = document.getElementById("formStatus");
  formStatus.textContent = "";
  formStatus.hidden = true;
}

function updateOrderingAvailability(isOpen) {
  orderingOpen = isOpen;

  const orderingStatus = document.getElementById("orderingStatus");
  const submitButton = document.querySelector(".submit-button");
  const formInputs = document.querySelectorAll("#orderForm input");
  const addButtons = document.querySelectorAll(".add-button");

  orderingStatus.hidden = isOpen;
  orderingStatus.textContent = isOpen ? "" : "Online ordering is currently closed. Please check back later.";
  submitButton.disabled = !isOpen;
  addButtons.forEach((button) => {
    button.disabled = !isOpen;
  });
  formInputs.forEach((input) => {
    input.disabled = !isOpen;
  });

  if (!isOpen) {
    setFormStatus("Online ordering is currently closed.", "warning");
  } else {
    clearFormStatus();
  }
}

async function refreshOrderingStatus() {
  try {
    const response = await fetch(`${ORDER_HANDLER_URL}?action=status`);
    const data = await response.json();
    updateOrderingAvailability(data.orderingOpen !== false);
  } catch (error) {
    console.warn("Could not check ordering status:", error);
    updateOrderingAvailability(true);
  }
}

function renderOrderConfirmation(orderData) {
  document.getElementById("confirmationOrderNumber").textContent = orderData.orderNumber;
  document.getElementById("confirmationName").textContent = orderData.name;
  document.getElementById("confirmationPhone").textContent = orderData.phone;
  document.getElementById("confirmationEmail").textContent = orderData.email;
  document.getElementById("confirmationTime").textContent = orderData.time;

  const confirmationItems = document.getElementById("confirmationItems");
  confirmationItems.innerHTML = "";

  orderData.cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.qty} x ${item.name} - ${formatPrice(item.price * item.qty)}`;
    confirmationItems.appendChild(li);
  });

  document.getElementById("confirmationTotal").textContent = `Total: ${formatPrice(orderData.total)}`;

  const confirmation = document.getElementById("orderConfirmation");
  confirmation.hidden = false;
  confirmation.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("startNewOrder").addEventListener("click", () => {
  document.getElementById("orderConfirmation").hidden = true;
  document.querySelector(".site-header").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  await refreshOrderingStatus();

  if (!orderingOpen) {
    setFormStatus("Online ordering is currently closed.", "warning");
    return;
  }

  if (cart.length === 0) {
    setFormStatus("Please add at least one item to your basket.", "error");
    return;
  }

  clearFormStatus();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const time = document.getElementById("time").value;

  const orderData = {
    orderNumber: generateOrderNumber(),
    name,
    phone,
    email,
    time,
    cart: cart.map((item) => ({ ...item })),
    total: calculateCartTotal(),
    timestamp: new Date().toISOString(),
  };

  try {
    setFormStatus("Submitting your order...", "info");

    await fetch(ORDER_HANDLER_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    renderOrderConfirmation(orderData);
    clearFormStatus();

    cart = [];
    renderCart();
    e.target.reset();
  } catch (error) {
    console.error("Error submitting order:", error);
    setFormStatus("Error sending order. Please try again.", "error");
  }
});

renderCategoryNav();
renderMenu();
renderCart();
refreshOrderingStatus();
