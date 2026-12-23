import type { Text } from "./drinks";
export type GalleryTag = "breakfast" | "mexican" | "seafood" | "cocktails" | "interior" | "community";
export type Photo = { src: string; w: number; h: number; tags: GalleryTag[]; alt: Text };

const p = (n: string, w: number, h: number, tags: GalleryTag[], en: string, es: string): Photo =>
  ({ src: `/images/${n}.webp`, w, h, tags, alt: { en, es } });

/* No event photos yet: add the "events" tag and photos here when the owners send some. */
export const gallery: Photo[] = [
  p("quesabirria", 865, 1298, ["mexican"], "Quesabirria tacos with consommé, rice and refried beans", "Tacos de quesabirria con consomé, arroz y frijoles refritos"),
  p("cocktail-lineup", 1800, 1008, ["cocktails"], "A row of bright cocktails along the bar", "Una fila de cocteles de colores sobre la barra"),
  p("mariachi-corner", 720, 1280, ["interior"], "Carved mariachi figure on the bar under papel picado", "Figura tallada de mariachi en la barra bajo el papel picado"),
  p("coronita-margarita", 1800, 1008, ["cocktails"], "Lime margarita with a small Corona tipped upside down in the glass", "Margarita de limón con una Coronita volteada en la copa"),
  p("deluxe-pancakes", 984, 898, ["breakfast"], "Pancakes with banana, strawberries and blueberries", "Pancakes con plátano, fresas y moras azules"),
  p("menudo", 984, 1476, ["mexican", "breakfast"], "Bowl of menudo with lime, onion, cilantro and dried chiles", "Plato de menudo con limón, cebolla, cilantro y chiles secos"),
  p("dining-room", 1800, 1008, ["interior", "community"], "Guests eating in the dining room", "Comensales en el salón"),
  p("steak-and-shrimp", 984, 1476, ["seafood", "mexican"], "Ribeye and grilled shrimp with rice and beans", "Ribeye y camarones a la plancha con arroz y frijoles"),
  p("shrimp-cocktail", 1800, 1008, ["seafood"], "Shrimp cocktail in a tall goblet with lime", "Coctel de camarones en copa con limón"),
  p("welcome", 720, 920, ["community"], "A member of the La Parada team waving by the front door", "Integrante del equipo de La Parada saludando en la entrada"),
  p("deluxe-waffle", 984, 1476, ["breakfast"], "Belgian waffle with fresh fruit and berry sauce", "Waffle belga con fruta fresca y salsa de moras"),
  p("mangonada", 1800, 1008, ["cocktails"], "Mango cocktail with a thick chamoy and chile rim", "Coctel de mango con orilla de chamoy y chile"),
  p("molcajete", 720, 1280, ["mexican", "seafood"], "Volcanic stone molcajete piled with meat, shrimp and greens", "Molcajete de piedra volcánica con carnes, camarones y verduras"),
  p("barrels", 1800, 1008, ["interior"], "Tequila barrels and paintings on the dining room wall", "Barriles de tequila y cuadros en la pared del salón"),
  p("steak-and-eggs", 984, 1476, ["breakfast", "mexican"], "Ribeye with fried eggs, rice, beans and salsa", "Ribeye con huevos estrellados, arroz, frijoles y salsa"),
  p("talavera-tostada", 360, 440, ["mexican"], "Avocado-topped tostada on a painted Talavera-style plate", "Tostada con aguacate en un plato pintado estilo Talavera"),
  p("talavera-enchiladas", 360, 430, ["mexican"], "Enchiladas with cream, rice, beans and salad on a painted plate", "Enchiladas con crema, arroz, frijoles y ensalada en un plato pintado"),
  p("tequila-pour", 1800, 1008, ["cocktails"], "Bartender pouring a shot into a salt-rimmed glass", "Cantinero sirviendo un caballito con orilla de sal"),
  p("jade-cocktail", 1800, 1008, ["cocktails"], "Green cocktail with a chile rim and cactus garnish", "Coctel verde con orilla de chile y nopal"),
  p("mural", 720, 860, ["interior", "community"], "Hand-painted flowers and pancakes on the black outside wall", "Flores y pancakes pintados a mano en la pared negra de afuera"),
  p("guacamole-and-beer", 720, 1280, ["mexican", "cocktails"], "Guacamole, chips and three beers on the bar", "Guacamole, totopos y tres cervezas en la barra"),
  p("waffle-tower", 720, 1280, ["breakfast"], "Stacked waffle with whipped cream, berries and chocolate", "Torre de waffle con crema batida, fresas y chocolate"),
  p("back-bar", 1800, 1008, ["cocktails", "interior"], "Bottles lined up on the back bar", "Botellas en los estantes de la barra"),
  p("benedict", 720, 960, ["breakfast"], "Benedict with hollandaise and hash browns", "Huevos benedictinos con salsa holandesa y hash browns"),
  p("cook-finishing", 1800, 1008, ["community"], "A cook finishing a plate by hand", "Un cocinero terminando un platillo a mano"),
  p("orange-juice", 984, 1476, ["breakfast"], "Glass of orange juice with a carved orange", "Vaso de jugo de naranja con una naranja tallada"),
  p("this-is-us", 1800, 1008, ["interior", "community"], "Sign reading This is us: our life, our story, our home", "Letrero que dice This is us: our life, our story, our home"),
];
