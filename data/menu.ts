import type { Text } from "./drinks";

export type MenuItem = {
  id: string;
  name: Text;
  description?: Text;
  price: number;
  category: CategoryId;
  image?: string;
  available: boolean;
  featured: boolean;
  /** Only served Friday to Sunday. */
  weekendOnly?: boolean;
  /** Fill in only once the owners confirm it. */
  dietary?: ("vegetarian" | "vegan" | "gluten-free")[];
  /** Mark dishes the owners want flagged for the raw / undercooked notice. */
  foodSafetyNotice?: boolean;
};
export type CategoryId =
  | "omelets" | "mexican-breakfast" | "sweet" | "classic" | "benedicts"
  | "house" | "seafood" | "weekend" | "antojitos" | "lunch";
export type Category = { id: CategoryId; name: Text; note?: Text; image?: string };

export const categories: Category[] = [
  { id: "mexican-breakfast", name: { en: "Traditional Mexican Breakfast", es: "Desayuno mexicano tradicional" },
    note: { en: "Served with refried beans and country potatoes unless the dish says otherwise.", es: "Se sirve con frijoles refritos y papas country, salvo que el platillo indique otra cosa." } },
  { id: "omelets", name: { en: "Omelets", es: "Omelettes" },
    note: { en: "With country potatoes or hash browns, and white, wheat, English muffin or sourdough toast.", es: "Con papas country o hash browns, y pan tostado blanco, integral, muffin inglés o de masa madre." } },
  { id: "sweet", name: { en: "Sweet Breakfast", es: "Desayunos dulces" },
    note: { en: "Served until 2 PM.", es: "Se sirven hasta las 2 PM." } },
  { id: "classic", name: { en: "Classic Breakfast", es: "Desayunos clásicos" },
    note: { en: "With two eggs and country potatoes or hash browns.", es: "Con dos huevos y papas country o hash browns." } },
  { id: "benedicts", name: { en: "Benedicts", es: "Benedictinos" },
    note: { en: "With country potatoes or hash browns. Served until 2 PM.", es: "Con papas country o hash browns. Se sirven hasta las 2 PM." } },
  { id: "house", name: { en: "House Specialties", es: "Especialidades de la casa" },
    note: { en: "Served with rice, refried beans and tortillas.", es: "Se sirven con arroz, frijoles refritos y tortillas." } },
  { id: "seafood", name: { en: "Seafood", es: "Mariscos" } },
  { id: "weekend", name: { en: "Weekend Specials", es: "Especiales de fin de semana" },
    note: { en: "Friday, Saturday and Sunday only.", es: "Solo viernes, sábado y domingo." } },
  { id: "antojitos", name: { en: "Mexican Antojitos", es: "Antojitos mexicanos" } },
  { id: "lunch", name: { en: "Lunch Specials", es: "Especiales de comida" },
    note: { en: "Served with rice, beans and your choice of meat.", es: "Se sirven con arroz, frijoles y la carne que elijas." } },
];

type Opts = Partial<Pick<MenuItem, "image" | "featured" | "weekendOnly" | "available">>;
type Row = [id: string, en: string, es: string, price: number, dEn?: string, dEs?: string, opts?: Opts];

const rows: Record<CategoryId, Row[]> = {
  omelets: [
    ["la-parada-omelet", "La Parada Omelet", "Omelette La Parada", 17.75, "Ham, mushrooms and grilled onions with Jack and cheddar.", "Jamón, champiñones y cebolla asada con quesos Jack y cheddar."],
    ["ranchero-omelet", "Ranchero Omelet", "Omelette Ranchero", 17.75, "Chorizo, onions, tomatoes, cilantro and cheese, finished with salsa ranchera.", "Chorizo, cebolla, jitomate, cilantro y queso, con salsa ranchera."],
    ["ribeye-omelet", "Ribeye Steak Omelet", "Omelette de Ribeye", 17.75, "Angus ribeye, mushrooms, onions, tomatoes and cheese, finished with salsa ranchera.", "Ribeye Angus, champiñones, cebolla, jitomate y queso, con salsa ranchera."],
    ["meat-lover-omelet", "Meat Lover Omelet", "Omelette Meat Lover", 17.75, "Ham, bacon, sausage, onions and cheese.", "Jamón, tocino, salchicha, cebolla y queso."],
    ["carnitas-omelet", "Carnitas Omelet", "Omelette de Carnitas", 17.75, "Slow-cooked pork shoulder, sautéed onions and melted Jack and cheddar, finished with Mama's salsa ranchera.", "Espaldilla de cerdo a fuego lento, cebolla salteada y quesos Jack y cheddar, con la salsa ranchera de Mamá.", { featured: true }],
    ["veggie-omelet", "Veggie Omelet", "Omelette de Verduras", 17.75, "Mushrooms, onions, tomatoes, bell peppers, spinach, cheese and avocado.", "Champiñones, cebolla, jitomate, pimiento, espinaca, queso y aguacate."],
    ["california-omelet", "California Omelet", "Omelette California", 17.75, "Bacon, tomatoes and cheese with tomato sauce, avocado and sour cream.", "Tocino, jitomate y queso con salsa de jitomate, aguacate y crema."],
    ["denver-omelet", "Denver Omelet", "Omelette Denver", 17.75, "Ham, onions, bell peppers and cheese.", "Jamón, cebolla, pimiento y queso."],
  ],
  "mexican-breakfast": [
    ["la-parada-huevos-rancheros", "La Parada Huevos Rancheros", "Huevos Rancheros La Parada", 17.75, "Two chorizo and cheese enchiladas with eggs, avocado, sour cream, tomatoes, cilantro and salsa ranchera.", "Dos enchiladas de chorizo y queso con huevos, aguacate, crema, jitomate, cilantro y salsa ranchera."],
    ["huevos-rancheros", "Tradicionales Huevos Rancheros", "Huevos Rancheros Tradicionales", 17.75, "Two fried eggs on two fried corn tortillas with salsa ranchera, sour cream, onion and queso fresco.", "Dos huevos estrellados sobre dos tortillas de maíz fritas con salsa ranchera, crema, cebolla y queso fresco."],
    ["molcajete-chilaquiles", "Molcajete de Chilaquiles", "Molcajete de Chilaquiles", 32.75, "A volcanic stone bowl of red and green chilaquiles with carne asada, chorizo, chicken, cactus, grilled onions, jalapeño, queso fresco, sour cream and spicy salsa.", "Molcajete de piedra volcánica con chilaquiles rojos y verdes, carne asada, chorizo, pollo, nopal, cebolla asada, jalapeño, queso fresco, crema y salsa picante.", { featured: true }],
    ["chilaquiles", "Chilaquiles Verdes o Rojos", "Chilaquiles Verdes o Rojos", 17.75, "Tortilla chips in green or red salsa with sour cream, queso fresco and onions. Choice of meat or two eggs.", "Totopos en salsa verde o roja con crema, queso fresco y cebolla. Con carne o dos huevos."],
    ["chilaquiles-trio", "Chilaquiles Trio", "Trío de Chilaquiles", 18.95, "Crisp corn tortilla chips in three salsas (verde, roja and ranchera) with queso fresco, onions, sour cream and two cage-free eggs.", "Totopos de maíz en tres salsas (verde, roja y ranchera) con queso fresco, cebolla, crema y dos huevos de gallina libre de jaula.", { featured: true }],
    ["chilaquiles-burrito", "Chilaquiles Burrito", "Burrito de Chilaquiles", 17.75, "A 14-inch flour tortilla with red or green chilaquiles, carne asada, refried beans, two fried eggs, queso fresco, sour cream and onions. Served without sides.", "Tortilla de harina de 14 pulgadas con chilaquiles rojos o verdes, carne asada, frijoles refritos, dos huevos estrellados, queso fresco, crema y cebolla. Sin guarniciones."],
    ["azteca-breakfast", "Azteca Breakfast", "Desayuno Azteca", 17.75, "Grilled Mexican chorizo with two eggs, cactus, queso fresco and your choice of tortillas.", "Chorizo mexicano a la parrilla con dos huevos, nopal, queso fresco y las tortillas que prefieras.", { featured: true, image: "/images/azteca-breakfast.webp" }],
    ["machaca", "Machaca", "Machaca", 17.75, "Eggs scrambled with shredded beef or chicken, onions, tomatoes, cilantro and jalapeño. Choice of tortillas.", "Huevos revueltos con carne de res o pollo deshebrado, cebolla, jitomate, cilantro y jalapeño. Con tortillas a elegir."],
    ["mama-bear", "Mama Bear Breakfast", "Desayuno Mamá Osa", 17.75, "One chicken or pork tamale with queso fresco and two eggs.", "Un tamal de pollo o puerco con queso fresco y dos huevos."],
    ["huevos-nopal", "Huevos con Nopal", "Huevos con Nopal", 16.95, "Eggs scrambled with cactus, onions, cilantro and jalapeños. Choice of tortillas.", "Huevos revueltos con nopal, cebolla, cilantro y jalapeños. Con tortillas a elegir."],
    ["huevos-chorizo", "Huevos con Chorizo", "Huevos con Chorizo", 17.75, "Eggs scrambled with chorizo. Choice of tortillas.", "Huevos revueltos con chorizo. Con tortillas a elegir."],
    ["huevos-mexicana", "Huevos a la Mexicana", "Huevos a la Mexicana", 16.95, "Eggs scrambled with onions, tomatoes and jalapeños. Choice of tortillas.", "Huevos revueltos con cebolla, jitomate y jalapeños. Con tortillas a elegir."],
    ["huevos-jamon", "Huevos con Jamón", "Huevos con Jamón", 17.75, "Eggs scrambled with ham and onions. Choice of tortillas.", "Huevos revueltos con jamón y cebolla. Con tortillas a elegir."],
    ["skillet-burrito", "Skillet Breakfast Burrito", "Burrito Skillet", 17.75, "Eggs, sausage, bacon, ham, chorizo, country potatoes, onions, tomatoes, cilantro and cheese in a flour tortilla.", "Huevos, salchicha, tocino, jamón, chorizo, papas country, cebolla, jitomate, cilantro y queso en tortilla de harina."],
    ["machaca-burrito", "Machaca Breakfast Burrito", "Burrito de Machaca", 17.75, "Machaca-style eggs with onions, tomatoes, cilantro, jalapeño and cheese in a flour tortilla.", "Huevos con machaca, cebolla, jitomate, cilantro, jalapeño y queso en tortilla de harina."],
    ["chorizo-burrito", "Chorizo Breakfast Burrito", "Burrito de Chorizo", 17.75, "Scrambled eggs, chorizo and cheese in a flour tortilla.", "Huevos revueltos, chorizo y queso en tortilla de harina."],
    ["breakfast-tacos", "Breakfast Tacos", "Tacos de Desayuno", 17.75, "Two flour tortillas with cage-free eggs, chorizo, country potatoes and cheese.", "Dos tortillas de harina con huevos de gallina libre de jaula, chorizo, papas country y queso."],
    ["bistec-mexicana", "Bistec a la Mexicana", "Bistec a la Mexicana", 17.75, "Diced beef with pico de gallo and spicy house salsa. Corn or flour tortillas.", "Bistec en trozos con pico de gallo y salsa picante de la casa. Tortillas de maíz o harina."],
  ],
  sweet: [
    ["waffle-platter", "Belgian Waffle Platter", "Platillo de Waffle Belga", 17.25, "Belgian waffle with two eggs and two strips of bacon or two link sausages.", "Waffle belga con dos huevos y dos tiras de tocino o dos salchichas."],
    ["pancake-platter", "Pancake Platter", "Platillo de Pancakes", 16.75, "Two buttermilk pancakes with two eggs and bacon or sausage.", "Dos pancakes de buttermilk con dos huevos y tocino o salchicha."],
    ["french-toast-platter", "Cinnamon French Toast Platter", "Platillo de Pan Francés con Canela", 16.75, "Two slices of brown sugar French toast with two eggs and bacon or sausage.", "Dos rebanadas de pan francés con azúcar morena, dos huevos y tocino o salchicha."],
    ["deluxe-waffle", "Deluxe Belgian Waffle", "Waffle Belga Deluxe", 16.25, "Topped with fresh fruit, berry sauce and powdered sugar.", "Con fruta fresca, salsa de moras y azúcar glass.", { image: "/images/deluxe-waffle.webp" }],
    ["deluxe-pancakes", "Deluxe Pancakes", "Pancakes Deluxe", 15.75, "Two pancakes topped with fresh fruit, berry sauce and powdered sugar.", "Dos pancakes con fruta fresca, salsa de moras y azúcar glass.", { featured: true, image: "/images/deluxe-pancakes.webp" }],
    ["deluxe-french-toast", "Deluxe Cinnamon French Toast", "Pan Francés con Canela Deluxe", 15.75, "Two slices topped with fresh fruit, berry sauces and powdered sugar.", "Dos rebanadas con fruta fresca, salsas de moras y azúcar glass."],
    ["deluxe-parfait", "Deluxe Yogurt Parfait", "Parfait de Yogurt Deluxe", 15.75, "Vanilla yogurt, granola and fresh fruit with a side of cinnamon French toast.", "Yogurt de vainilla, granola y fruta fresca, con pan francés de canela al lado."],
    ["pan-dulce", "Pan Dulce", "Pan Dulce", 5.25, "Mexican sweet bread.", "Pan dulce mexicano.", { weekendOnly: true }],
  ],
  classic: [
    ["classic-american", "Classic American Breakfast", "Desayuno Americano Clásico", 17.75, "Two strips of bacon or two sausage patties, with your choice of toast.", "Dos tiras de tocino o dos salchichas tipo patty, con el pan tostado que elijas."],
    ["ribeye-eggs", "Ribeye Steak & Eggs", "Ribeye con Huevos", 24.75, "Angus ribeye with your choice of toast.", "Ribeye Angus con el pan tostado que elijas."],
    ["chicken-fried-steak", "Chicken Fried Steak", "Chicken Fried Steak", 21.75, "Hand-battered cube steak with sausage country gravy and toast.", "Bistec empanizado a mano con gravy de salchicha y pan tostado."],
  ],
  benedicts: [
    ["classic-benedict", "Classic Benedict", "Benedictino Clásico", 17.95, "Canadian bacon, poached eggs and hollandaise on an English muffin.", "Tocino canadiense, huevos pochados y salsa holandesa sobre muffin inglés."],
    ["steak-benedict", "Steak Benedict", "Benedictino de Ribeye", 19.5, "Angus ribeye, poached eggs and hollandaise on an English muffin.", "Ribeye Angus, huevos pochados y salsa holandesa sobre muffin inglés."],
    ["chorizo-benedict", "Chorizo Benedict", "Benedictino de Chorizo", 17.95, "Homemade chorizo, poached eggs and hollandaise on an English muffin.", "Chorizo hecho en casa, huevos pochados y salsa holandesa sobre muffin inglés.", { featured: true }],
    ["veggie-benedict", "Veggie Benedict", "Benedictino de Verduras", 17.5, "Sautéed spinach, tomatoes, onions and avocado with poached eggs and hollandaise on an English muffin.", "Espinaca salteada, jitomate, cebolla y aguacate con huevos pochados y salsa holandesa sobre muffin inglés."],
  ],
  house: [
    ["molcajete-mar-tierra", "Molcajete de Mar y Tierra", "Molcajete de Mar y Tierra", 32.25, "Carne asada, chicken, chorizo, shrimp, mussels, cactus, grilled onions and jalapeño with queso fresco and spicy house salsa.", "Carne asada, pollo, chorizo, camarones, mejillones, nopal, cebolla asada y jalapeño con queso fresco y salsa picante de la casa.", { featured: true, image: "/images/molcajete.webp" }],
    ["molcajete-carne", "Molcajete de Carne", "Molcajete de Carne", 28.75, "Carne asada, chorizo, chicken, cactus, grilled onions and jalapeño with queso fresco and spicy salsa.", "Carne asada, chorizo, pollo, nopal, cebolla asada y jalapeño con queso fresco y salsa picante."],
    ["grilled-mexican-steak", "Grilled Mexican Steak", "Bistec Mexicano a la Parrilla", 23.75, "10 oz Angus ribeye with grilled onions and jalapeño.", "Ribeye Angus de 10 oz con cebolla asada y jalapeño."],
    ["steak-shrimp", "Steak & Shrimp", "Ribeye con Camarones", 26.75, "10 oz Angus ribeye with a skewer of jumbo shrimp.", "Ribeye Angus de 10 oz con una brocheta de camarones jumbo.", { image: "/images/steak-and-shrimp.webp" }],
    ["carne-asada", "Carne Asada", "Carne Asada", 23.75, "10 oz Angus ribeye with roasted green onion, tomato and serrano.", "Ribeye Angus de 10 oz con cebollita, jitomate y serrano asados."],
    ["steak-ranchero", "Steak Ranchero", "Bistec Ranchero", 23.75, "10 oz Angus ribeye in tomato salsa with bell peppers, onions, cilantro and serrano.", "Ribeye Angus de 10 oz en salsa de jitomate con pimiento, cebolla, cilantro y serrano."],
    ["chile-relleno", "Chile Relleno", "Chile Relleno", 23.75, "Poblano pepper stuffed with mozzarella, battered and fried, with tomato sauce, sour cream and queso fresco.", "Chile poblano relleno de mozzarella, capeado y frito, con salsa de jitomate, crema y queso fresco."],
    ["quesabirria", "Quesabirria", "Quesabirria", 23.75, "Three tacos of slow-stewed beef and melted mozzarella with cilantro and onions, and a cup of beef consommé for dipping.", "Tres tacos de res guisada a fuego lento con mozzarella derretido, cilantro y cebolla, y su consomé para remojar.", { featured: true, image: "/images/quesabirria.webp" }],
    ["carnitas-plate", "Carnitas Plate", "Plato de Carnitas", 23.75, "Homemade caramelized pork shoulder, slow fried. Try it chile verde style with roasted salsa ranchera.", "Espaldilla de cerdo caramelizada, frita a fuego lento. Pruébala estilo chile verde con salsa ranchera asada."],
    ["carnitas-tacos", "Rustic Carnitas Tacos", "Tacos Rústicos de Carnitas", 23.75, "Three carnitas tacos with onions, cilantro, queso fresco and our special hot sauce.", "Tres tacos de carnitas con cebolla, cilantro, queso fresco y nuestra salsa picante especial."],
  ],
  seafood: [
    ["camarones-cocktail", "Camarones Cocktail", "Coctel de Camarones", 19.75, undefined, undefined, { image: "/images/shrimp-cocktail.webp" }],
    ["pulpo-camarones", "Pulpo & Camarones Cocktail", "Coctel de Pulpo y Camarones", 24.75, "Octopus and shrimp. Served with rice, refried beans and tortillas.", "Pulpo y camarones. Se sirve con arroz, frijoles refritos y tortillas."],
    ["molcajete-mariscos", "Molcajete de Mariscos", "Molcajete de Mariscos", 28.75, "Shrimp, scallops, octopus, green mussels, calamari, fish and clams with lime, house tequila and house seasoning.", "Camarones, callo, pulpo, mejillón verde, calamar, pescado y almejas con limón, tequila y sazón de la casa."],
    ["siete-mares", "7 Mares Soup", "Caldo 7 Mares", 28.75, "Vegetable soup with shrimp, scallops, octopus, green mussels, calamari, fish and clams.", "Caldo de verduras con camarones, callo, pulpo, mejillón verde, calamar, pescado y almejas."],
  ],
  weekend: [
    ["menudo", "Menudo", "Menudo", 16.5, undefined, undefined, { weekendOnly: true, image: "/images/menudo.webp" }],
    ["barbacoa", "Barbacoa con Consomé", "Barbacoa con Consomé", 17.5, undefined, undefined, { weekendOnly: true }],
  ],
  antojitos: [
    ["chips-salsa", "Chips & Salsa", "Totopos con Salsa", 6.75],
    ["chips-guacamole", "Chips & Guacamole", "Totopos con Guacamole", 13.75, undefined, undefined, { image: "/images/guacamole-and-beer.webp" }],
    ["chips-pico", "Chips & Pico de Gallo", "Totopos con Pico de Gallo", 11.75],
    ["chips-beans", "Chips & Refried Beans", "Totopos con Frijoles Refritos", 11.75],
    ["street-taco", "Street Taco", "Taco Callejero", 3.95],
    ["torta", "Torta", "Torta", 13.75, "Sour cream, mayonnaise, lettuce, tomato and onions.", "Crema, mayonesa, lechuga, jitomate y cebolla."],
    ["burrito", "Burrito", "Burrito", 13.75, "Rice, beans, Jack and cheddar, lettuce, tomato, onions and cilantro.", "Arroz, frijoles, quesos Jack y cheddar, lechuga, jitomate, cebolla y cilantro."],
    ["protein-bowl", "Protein Bowl", "Protein Bowl", 13.75, "Choice of meat with rice, beans, cheese, sour cream, lettuce and pico de gallo.", "La carne que elijas con arroz, frijoles, queso, crema, lechuga y pico de gallo."],
    ["wet-burrito", "Wet Burrito", "Burrito Bañado", 13.75, "Rice, beans, Jack and cheddar, lettuce, tomato, onions and cilantro.", "Arroz, frijoles, quesos Jack y cheddar, lechuga, jitomate, cebolla y cilantro."],
    ["veggie-burrito", "Veggie Burrito", "Burrito de Verduras", 13.75, "Rice, beans, cheese, lettuce, tomato, bell peppers, avocado, mushrooms, spinach, onions and cilantro.", "Arroz, frijoles, queso, lechuga, jitomate, pimiento, aguacate, champiñones, espinaca, cebolla y cilantro."],
    ["meat-quesadilla", "Meat Quesadilla", "Quesadilla con Carne", 13],
  ],
  lunch: [
    ["lunch-tacos", "Two Street Tacos", "Dos Tacos Callejeros", 13.75],
    ["lunch-enchiladas", "Two Red Enchiladas", "Dos Enchiladas Rojas", 13.75],
    ["lunch-combo", "One Street Taco and One Red Enchilada", "Un Taco Callejero y Una Enchilada Roja", 13.75],
  ],
};

export const menu: MenuItem[] = categories.flatMap(({ id: category }) =>
  rows[category].map(([id, en, es, price, dEn, dEs, o]) => ({
    id, category, price,
    name: { en, es },
    description: dEn && dEs ? { en: dEn, es: dEs } : undefined,
    available: true,
    featured: false,
    ...o,
  })),
);

export const byId = (id: string) => menu.find((m) => m.id === id)!;
export const money = (n: number) => `$${n.toFixed(2)}`;
