export type Text = { en: string; es: string };
export type Drink = { id: string; name: Text; description?: Text; image?: string; price?: number };

const same = (s: string): Text => ({ en: s, es: s });

export const specialties: Drink[] = [
  { id: "mangonada", name: same("Mangonada Tequila"), image: "/images/mangonada.webp",
    description: { en: "Tropical mango and lime margarita with chamoy.", es: "Margarita tropical de mango y limón con chamoy." } },
  { id: "rosa-guanajuato", name: same("La Rosa de Guanajuato"),
    description: { en: "RumChata and horchata, topped with cinnamon.", es: "RumChata y horchata, con canela espolvoreada." } },
  { id: "mezcalitas", name: same("Mezcalitas"),
    description: { en: "Mezcal with orange and lime juice.", es: "Mezcal con jugo de naranja y limón." } },
  { id: "coronarita", name: same("CoronaRita"), image: "/images/coronita-margarita.webp",
    description: { en: "Traditional lime margarita with a small Corona tipped in.", es: "Margarita tradicional de limón con una Coronita volteada adentro." } },
  { id: "cazuela", name: same("Cazuela / Jarrito"),
    description: { en: "The traditional one: fruit juice, lime and tequila.", es: "La tradicional: jugo de frutas, limón y tequila." } },
];

export const signature: Drink[] = [
  { id: "bloody-mary", name: same("Bloody Mary / Maria") },
  { id: "tequila-sunrise", name: same("Tequila Sunrise") },
  { id: "screwdriver", name: { en: "Screwdriver", es: "Desarmador" } },
  { id: "cafe-baileys", name: same("Café Baileys") },
  { id: "mimosa", name: { en: "Mimosa, orange or pineapple", es: "Mimosa de naranja o piña" } },
  { id: "house-margarita", name: { en: "House Margarita", es: "Margarita de la casa" } },
  { id: "skinny-margarita", name: same("Skinny Margarita") },
  { id: "cadillac-margarita", name: { en: "Cadillac Margarita", es: "Margarita Cadillac" } },
  { id: "pina-colada", name: same("Piña Colada") },
  { id: "paloma", name: same("Paloma") },
  { id: "daiquiri", name: { en: "Daiquiri", es: "Daiquirí" } },
  { id: "cuba-libre", name: same("Cuba Libre") },
  { id: "bye-bye-mf", name: same("Bye Bye! M.F.") },
  { id: "malibu-sunset", name: same("Malibu Sunset") },
  { id: "tsunami", name: same("Tsunami") },
];

export const beers: { group: Text; names: Text[] }[] = [
  { group: { en: "Imported", es: "Importadas" },
    names: ["Corona", "Pacifico", "Modelo Especial", "Negra Modelo", "Victoria", "Dos Equis"].map(same)
      .concat({ en: "Imported beer bucket", es: "Cubeta de cerveza importada" }) },
  { group: { en: "Domestic", es: "Nacionales de EE. UU." }, names: ["Bud Light", "Budweiser"].map(same) },
];

/* Waiting on the owners before listing: Micheladas, Horchata. */
