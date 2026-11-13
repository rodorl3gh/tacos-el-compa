export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image_path: string;
  active: number;
  ingredients?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  removedIngredients?: string[];
  addedIngredients?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Bistec",
    description: "Clásico taco de bistec de res sazonado a la parrilla",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/Bistec.png",
    active: 1,
  },
  {
    id: 2,
    name: "Longaniza",
    description: "Longaniza artesanal dorada al comal con ese toque casero",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/Longaniza.png",
    active: 1,
  },
  {
    id: 3,
    name: "Campechano",
    description: "La mezcla perfecta de bistec y longaniza en un solo taco",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/Campechano.png",
    active: 1,
  },
  {
    id: 4,
    name: "Enchilada",
    description: "Tortilla bañada en salsa roja rellena de carne jugosa",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/Enchilada.png",
    active: 1,
  },
  {
    id: 5,
    name: "Alambre",
    description: "Bistec con pimiento, cebolla y queso fundido",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/Alambre.png",
    active: 1,
    ingredients: ["Bistec", "Pimiento", "Cebolla", "Queso"],
  },
  {
    id: 6,
    name: "Chuleta",
    description: "Jugosa chuleta de cerdo asada al carbón",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/Chuleta.png",
    active: 1,
  },
  {
    id: 7,
    name: "Chorizo Español",
    description: "Chorizo español auténtico doradito y lleno de sabor",
    price: 25,
    category: "Clásicos",
    image_path: "/uploads/catalog/chorizo-espanol.png",
    active: 1,
  },
  {
    id: 8,
    name: "Huichapense",
    description: "Chuleta con bistec y queso fundido. ¡Orgullo local!",
    price: 25,
    category: "Especialidades",
    image_path: "/uploads/catalog/Huichapense.png",
    active: 1,
    ingredients: ["Chuleta", "Bistec", "Queso"],
  },
  {
    id: 9,
    name: "Colombiano",
    description: "Chorizo español con enchilada, una combinación explosiva",
    price: 25,
    category: "Especialidades",
    image_path: "/uploads/catalog/Colombiano.png",
    active: 1,
    ingredients: ["Chorizo Español", "Enchilada"],
  },
  {
    id: 10,
    name: "El Güero",
    description: "Chorizo español con bistec para los que quieren potencia",
    price: 25,
    category: "Especialidades",
    image_path: "/uploads/catalog/el-guero.png",
    active: 1,
    ingredients: ["Chorizo Español", "Bistec"],
  },
  {
    id: 11,
    name: "Toluqueño",
    description: "Chuleta con longaniza, tradición que se siente en cada mordida",
    price: 25,
    category: "Especialidades",
    image_path: "/uploads/catalog/toluqueno.png",
    active: 1,
    ingredients: ["Chuleta", "Longaniza"],
  },
  {
    id: 12,
    name: "Volcán",
    description: "Chuleta, enchilada, chorizo y queso. ¡El más potente de la casa!",
    price: 30,
    category: "Especialidades",
    image_path: "/uploads/catalog/volcan.png",
    active: 1,
    ingredients: ["Chuleta", "Enchilada", "Chorizo", "Queso"],
  },
  {
    id: 13,
    name: "Con Queso Extra",
    description: "Agrega queso fundido a cualquier taco y llévalo al siguiente nivel",
    price: 5,
    category: "Extras",
    image_path: "/uploads/catalog/Con Queso Extra.png",
    active: 1,
  },
  {
    id: 14,
    name: "Agua de Sabor 1L",
    description: "Agua fresca del día: horchata, jamaica, tamarindo o limón",
    price: 25,
    category: "Bebidas",
    image_path: "/uploads/catalog/Agua de Sabor 1L.png",
    active: 1,
  },
  {
    id: 15,
    name: "Agua de Sabor 1.5L",
    description: "Agua fresca del día tamaño familiar",
    price: 35,
    category: "Bebidas",
    image_path: "/uploads/catalog/Agua de Sabor 1.5L.png",
    active: 1,
  },
  {
    id: 16,
    name: "Jarritos 600ml",
    description: "Refresco mexicano de sabores: mandarina, toronja, piña, lima-limón",
    price: 20,
    category: "Bebidas",
    image_path: "/uploads/catalog/Jarritos 600ml.png",
    active: 1,
  },
  {
    id: 17,
    name: "Jugos Boing 500ml",
    description: "Jugo de frutas natural en caja: mango, guayaba, manzana",
    price: 18,
    category: "Bebidas",
    image_path: "/uploads/catalog/Jugos Boing 500ml.png",
    active: 1,
  },
  {
    id: 18,
    name: "Coca-Cola de Vidrio",
    description: "La clásica e inigualable Coca-Cola en botella de vidrio",
    price: 20,
    category: "Bebidas",
    image_path: "/uploads/catalog/Coca-Cola de Vidrio.png",
    active: 1,
  },
];

export const taquizas = {
  title: "Taquiza para Eventos",
  description: "Llevamos los tacos hasta tu evento. Contáctanos para cotizar.",
  phone: "7731028736",
};

export const todosIncluyen = [
  "Papa frita",
  "Cebolla cocida",
  "Nopal",
  "Cebolla fresca",
  "Cilantro",
  "Chiles Toreados",
  "Pico de Gallo",
  "Ensalada de Habanero",
  "Salsa Roja",
  "Salsa Verde",
  "Limones",
];

export const businessInfo = {
  name: "Tacos El Compita",
  slogan: "Nuestros Tradicionales Tacos con Papas",
  address: "Calle Ledezma, Las Palmas, Huichapan, Hidalgo Centro",
  phone: "7731028736",
  logoPath: "/uploads/catalog/Logo Tacos El Compita.png",
  faviconPath: "/uploads/catalog/Favicon Tacos El Compita.png",
};
