export interface MenuItem {
  id: string;
  name: string;
  price: number;
  secondaryPrice?: number;
  secondaryLabel?: string;
  primaryLabel?: string;
  description?: string;
  category: MenuCategory;
  popular?: boolean;
}

export type MenuCategory =
  | 'Starters'
  | 'Meals & Poratta'
  | 'Rice'
  | 'Noodles'
  | 'Kottu & Pasta'
  | 'Subs & Sandwiches'
  | 'Burgers & Pizza'
  | 'Indian Gravy & Bread'
  | 'Cold Drinks'
  | 'Hot & Soft Drinks';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Meals & Poratta',
  'Rice',
  'Noodles',
  'Kottu & Pasta',
  'Subs & Sandwiches',
  'Burgers & Pizza',
  'Indian Gravy & Bread',
  'Cold Drinks',
  'Hot & Soft Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  { id: 'st-1', name: 'Chicken 65', price: 55, category: 'Starters', popular: true },
  { id: 'st-2', name: 'Chicken Manchurian', price: 55, category: 'Starters' },
  { id: 'st-3', name: 'Chilli Chicken', price: 55, category: 'Starters', popular: true },
  { id: 'st-4', name: 'Dragon Chicken', price: 55, category: 'Starters' },
  { id: 'st-5', name: 'Hot Crispy Chicken', price: 55, category: 'Starters' },

  // MEALS & PORATTA
  { id: 'ml-1', name: 'Chicken 65 & 2 Poratta', price: 70, category: 'Meals & Poratta' },
  { id: 'ml-2', name: 'Chicken Manchurian & 2 Poratta', price: 70, category: 'Meals & Poratta' },
  { id: 'ml-3', name: 'Chilli Chicken & 2 Poratta', price: 70, category: 'Meals & Poratta' },
  { id: 'ml-4', name: 'Dragon Chicken & 2 Poratta', price: 70, category: 'Meals & Poratta' },
  { id: 'ml-5', name: 'Hot Crispy Chicken & 2 Poratta', price: 70, category: 'Meals & Poratta' },
  { id: 'ml-6', name: 'Butter Chicken & 2 Poratta', price: 90, category: 'Meals & Poratta', popular: true },
  { id: 'ml-7', name: 'Chicken Tikka Masala & 2 Poratta', price: 90, category: 'Meals & Poratta', popular: true },
  { id: 'ml-8', name: 'Kadai Chicken & 2 Poratta', price: 90, category: 'Meals & Poratta' },
  { id: 'ml-9', name: 'Chicken Kolhapuri & 2 Poratta', price: 85, category: 'Meals & Poratta' },

  // RICE
  { id: 'rc-1', name: 'Tuna Fried Rice', price: 50, category: 'Rice' },
  { id: 'rc-2', name: 'Valhomas Fried Rice', price: 50, category: 'Rice', description: 'Smoked Maldivian tuna wok-tossed rice' },
  { id: 'rc-3', name: 'Chicken Fried Rice', price: 55, category: 'Rice', popular: true },
  { id: 'rc-4', name: 'Beef Fried Rice', price: 65, category: 'Rice' },
  { id: 'rc-5', name: 'Mix Fried Rice', price: 60, category: 'Rice' },
  { id: 'rc-6', name: 'Egg Fried Rice', price: 45, category: 'Rice' },
  { id: 'rc-7', name: 'Vegetable Rice', price: 50, category: 'Rice' },
  { id: 'rc-8', name: 'Schezwan Rice', price: 65, category: 'Rice' },
  { id: 'rc-9', name: 'Nasi Goreng', price: 65, category: 'Rice', popular: true },
  { id: 'rc-10', name: 'Chicken Biriyani', price: 65, category: 'Rice', popular: true },

  // NOODLES
  { id: 'nd-1', name: 'Tuna Fried Noodles', price: 50, category: 'Noodles' },
  { id: 'nd-2', name: 'Valhomas Fried Noodles', price: 50, category: 'Noodles' },
  { id: 'nd-3', name: 'Chicken Fried Noodles', price: 55, category: 'Noodles', popular: true },
  { id: 'nd-4', name: 'Beef Fried Noodles', price: 65, category: 'Noodles' },
  { id: 'nd-5', name: 'Mix Fried Noodles', price: 60, category: 'Noodles' },
  { id: 'nd-6', name: 'Egg Fried Noodles', price: 45, category: 'Noodles' },
  { id: 'nd-7', name: 'Vegetable Noodles', price: 50, category: 'Noodles' },
  { id: 'nd-8', name: 'Schezwan Noodles', price: 65, category: 'Noodles' },
  { id: 'nd-9', name: 'Bami Goreng', price: 65, category: 'Noodles', popular: true },

  // KOTTU & PASTA
  { id: 'kp-1', name: 'Tuna Kottu', price: 50, category: 'Kottu & Pasta' },
  { id: 'kp-2', name: 'Valhomas Kottu', price: 50, category: 'Kottu & Pasta' },
  { id: 'kp-3', name: 'Chicken Kottu', price: 55, category: 'Kottu & Pasta', popular: true },
  { id: 'kp-4', name: 'Beef Kottu', price: 65, category: 'Kottu & Pasta' },
  { id: 'kp-5', name: 'Mix Kottu', price: 60, category: 'Kottu & Pasta' },
  { id: 'kp-6', name: 'Chicken & Cheese Kottu', price: 65, category: 'Kottu & Pasta', popular: true },
  { id: 'kp-7', name: 'Beef & Cheese Kottu', price: 75, category: 'Kottu & Pasta' },
  { id: 'kp-8', name: 'Pasta Carbonara', price: 60, category: 'Kottu & Pasta' },
  { id: 'kp-9', name: 'Pasta Agliolio', price: 55, category: 'Kottu & Pasta' },

  // SUBS & SANDWICHES
  { id: 'ss-1', name: 'Tuna Submarine', price: 55, category: 'Subs & Sandwiches' },
  { id: 'ss-2', name: 'Chicken Submarine', price: 65, category: 'Subs & Sandwiches', popular: true },
  { id: 'ss-3', name: 'Beef Submarine', price: 75, category: 'Subs & Sandwiches' },
  { id: 'ss-4', name: 'Chilli Chicken Submarine', price: 65, category: 'Subs & Sandwiches' },
  { id: 'ss-5', name: 'Tandoori Submarine', price: 65, category: 'Subs & Sandwiches' },
  { id: 'ss-6', name: 'Tuna Sandwich', price: 50, category: 'Subs & Sandwiches' },
  { id: 'ss-7', name: 'Chicken Sandwich', price: 55, category: 'Subs & Sandwiches' },
  { id: 'ss-8', name: 'Tandoori Sandwich', price: 55, category: 'Subs & Sandwiches' },
  { id: 'ss-9', name: 'Chicken Club Sandwich', price: 55, category: 'Subs & Sandwiches', popular: true },

  // BURGERS & PIZZA
  { id: 'bp-1', name: 'Crispy Chicken Burger', price: 60, category: 'Burgers & Pizza' },
  { id: 'bp-2', name: 'Crispy Chicken Tower Burger', price: 80, category: 'Burgers & Pizza', popular: true },
  { id: 'bp-3', name: 'Beef Burger', price: 70, category: 'Burgers & Pizza' },
  { id: 'bp-4', name: 'Chicken and Chips', price: 55, category: 'Burgers & Pizza' },
  { id: 'bp-5', name: 'French Fries', price: 45, category: 'Burgers & Pizza' },
  { id: 'bp-6', name: 'Tuna Pizza', price: 120, category: 'Burgers & Pizza' },
  { id: 'bp-7', name: 'Chicken Pizza', price: 130, category: 'Burgers & Pizza' },
  { id: 'bp-8', name: 'Chicken & Mushroom Pizza', price: 135, category: 'Burgers & Pizza' },
  { id: 'bp-9', name: 'Tandoori Chicken Pizza', price: 135, category: 'Burgers & Pizza', popular: true },
  { id: 'bp-10', name: 'BBQ Chicken Pizza', price: 140, category: 'Burgers & Pizza' },
  { id: 'bp-11', name: 'Beef Pizza', price: 145, category: 'Burgers & Pizza' },

  // INDIAN GRAVY & BREAD
  { id: 'ig-1', name: 'Kadai Chicken', price: 75, primaryLabel: '1 PAX', secondaryPrice: 120, secondaryLabel: '2 PAX', category: 'Indian Gravy & Bread' },
  { id: 'ig-2', name: 'Chicken Tikka Masala', price: 75, primaryLabel: '1 PAX', secondaryPrice: 120, secondaryLabel: '2 PAX', category: 'Indian Gravy & Bread', popular: true },
  { id: 'ig-3', name: 'Butter Chicken', price: 75, primaryLabel: '1 PAX', secondaryPrice: 120, secondaryLabel: '2 PAX', category: 'Indian Gravy & Bread', popular: true },
  { id: 'ig-4', name: 'Chicken Kolhapuri', price: 70, primaryLabel: '1 PAX', secondaryPrice: 110, secondaryLabel: '2 PAX', category: 'Indian Gravy & Bread' },
  { id: 'ig-5', name: 'Plain Poratta', price: 8, category: 'Indian Gravy & Bread' },
  { id: 'ig-6', name: 'Butter Poratta', price: 10, category: 'Indian Gravy & Bread' },
  { id: 'ig-7', name: 'Garlic Poratta', price: 10, category: 'Indian Gravy & Bread' },

  // COLD DRINKS (Milkshakes, Frappuccinos, Mojitos, Lemonades, Iced Teas & Coffees)
  { id: 'cd-1', name: 'House Ferero Shake', price: 45, description: 'Hazelnut / Vanilla / Butter', category: 'Cold Drinks', popular: true },
  { id: 'cd-2', name: 'Chocolate Shake', price: 45, description: 'Dark Chocolate / Double Chocolate Powder', category: 'Cold Drinks' },
  { id: 'cd-3', name: 'Mac Caramel Shake', price: 45, description: 'Caramel / Macadamia', category: 'Cold Drinks' },
  { id: 'cd-4', name: 'Berilicious Shake', price: 45, description: 'Strawberry / Bubblegum', category: 'Cold Drinks' },
  { id: 'cd-5', name: 'Tropical Bliss Shake', price: 45, description: 'Mango / Passionfruit', category: 'Cold Drinks' },
  { id: 'cd-21', name: 'Regular Shake', price: 45, description: 'Strawberry', category: 'Cold Drinks' },
  { id: 'cd-6', name: "Nutty N' Naughty Shake", price: 45, description: 'Caramel / Hazelnut / Peanut Butter', category: 'Cold Drinks' },
  { id: 'cd-7', name: 'Oreo Chiller', price: 45, description: 'Butterscotch / Vanilla / Oreo Classic / Peanut Butter', category: 'Cold Drinks', popular: true },
  { id: 'cd-8', name: 'Classic Frappuccino', price: 45, description: 'Iced Coffee / Ice Cream', category: 'Cold Drinks' },
  { id: 'cd-9', name: 'Roche Frappuccino', price: 45, description: 'Iced Coffee / Double Chocolate / Hazelnut / Ice Cream', category: 'Cold Drinks' },
  { id: 'cd-10', name: 'Mac Frappuccino', price: 45, description: 'Iced Coffee / Macadamia / Ice Cream', category: 'Cold Drinks' },
  { id: 'cd-11', name: 'Skyblue Mojito', price: 45, description: 'Lychee / Tahitian Lime & Mint / Blue Curacao', category: 'Cold Drinks', popular: true },
  { id: 'cd-12', name: 'Classic Lime & Mint Mojito', price: 45, description: 'Tahitian Lime & Mint / Wild Mint', category: 'Cold Drinks' },
  { id: 'cd-13', name: 'Fruit Mojito', price: 45, description: 'Passion Fruit / Tahitian Lime & Mint', category: 'Cold Drinks' },
  { id: 'cd-14', name: 'Lime & Mint Lemonade', price: 35, description: 'Tahitian Lime & Mint / Wild Mint', category: 'Cold Drinks' },
  { id: 'cd-15', name: 'Strawberry Lemonade', price: 35, description: 'Strawberry / Lemon', category: 'Cold Drinks' },
  { id: 'cd-22', name: 'Tropical Bliss Lemonade', price: 35, description: 'Mango / Passionfruit', category: 'Cold Drinks' },
  { id: 'cd-16', name: 'Lychee Blue Paradise', price: 35, description: 'Lychee / Curacao', category: 'Cold Drinks' },
  { id: 'cd-17', name: 'Peach Iced Tea', price: 25, description: 'Triple Peach / Sugar Syrup', category: 'Cold Drinks' },
  { id: 'cd-18', name: 'Lemon Ice Tea', price: 25, description: 'Lemon / Sugar Syrup', category: 'Cold Drinks' },
  { id: 'cd-19', name: 'Iced Milk Coffee', price: 25, description: 'Chilled Café Milk Coffee', category: 'Cold Drinks' },
  { id: 'cd-20', name: 'Flavoured Iced Milk Coffee', price: 25, description: 'Iced Coffee / Vanilla / Espresso', category: 'Cold Drinks' },

  // HOT & SOFT DRINKS
  { id: 'hs-1', name: 'Illy Espresso', price: 20, category: 'Hot & Soft Drinks', popular: true },
  { id: 'hs-2', name: 'Illy Americano', price: 20, category: 'Hot & Soft Drinks' },
  { id: 'hs-3', name: 'Illy Black', price: 20, category: 'Hot & Soft Drinks' },
  { id: 'hs-4', name: 'Illy Milk', price: 25, category: 'Hot & Soft Drinks', popular: true },
  { id: 'hs-5', name: "Nescafe' Black", price: 6, category: 'Hot & Soft Drinks' },
  { id: 'hs-6', name: "Nescafe' Milk", price: 10, category: 'Hot & Soft Drinks' },
  { id: 'hs-7', name: 'Black Tea', price: 4, category: 'Hot & Soft Drinks' },
  { id: 'hs-8', name: 'Lemon Tea', price: 8, category: 'Hot & Soft Drinks' },
  { id: 'hs-9', name: 'Hot Chocolate', price: 20, category: 'Hot & Soft Drinks' },
  { id: 'hs-10', name: 'Coca-Cola / Sprite', price: 25, category: 'Hot & Soft Drinks' },
  { id: 'hs-11', name: 'Bitter Lemon', price: 25, category: 'Hot & Soft Drinks' },
  { id: 'hs-12', name: '100 Plus', price: 25, category: 'Hot & Soft Drinks' },
  { id: 'hs-13', name: 'Tiger Drink', price: 20, category: 'Hot & Soft Drinks' },
  { id: 'hs-14', name: 'XL Drink', price: 45, category: 'Hot & Soft Drinks' },
  { id: 'hs-15', name: 'Red Bull', price: 60, category: 'Hot & Soft Drinks' },
];
