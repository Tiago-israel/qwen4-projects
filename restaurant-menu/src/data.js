const U = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`

export const IMG = {
  ramen: U('photo-1569718212165-3a8278d5f624', 1000),
  friedRice: U('photo-1603133872878-684f208fb84b'),
  soyNoodles: U('photo-1585032226651-759b368d7246'),
  dumplings: U('photo-1563245372-f21724e3856d'),
  chowFun: U('photo-1621996346565-e3dbc646d9a9'),
  noodleBowl: U('photo-1552611052-33e04de081de'),
  pho: U('photo-1582878826629-29b7ad1cdc43'),
  friedChicken: U('photo-1562967914-608f82629710'),
  burger: U('photo-1550547660-d9450f859349'),
  tomYum: U('photo-1455619452474-d2be8b1e70cd'),
  soup: U('photo-1547592166-23ac45744acd'),
  icedTea: U('photo-1517701604599-bb29b565090c'),
  plated: U('photo-1504674900247-0877df9cc836', 1100),
  table: U('photo-1517248135467-4c7edcad34c4', 1100),
}

export const popular = [
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    desc: 'Wok-tossed jasmine rice, egg, scallion, sesame',
    price: 12,
    img: IMG.friedRice,
  },
  {
    id: 'prawn-chow-mein',
    name: 'Prawn Chow Mein',
    desc: 'Yellow noodles, king prawns, sprouts, scallion oil',
    price: 14,
    tag: 'Best seller',
    img: IMG.soyNoodles,
  },
  {
    id: 'steamed-dumplings',
    name: 'Steamed Dumplings',
    desc: 'Pork & chive, ginger-black vinegar dip',
    price: 9,
    img: IMG.dumplings,
  },
  {
    id: 'beef-chow-fun',
    name: 'Beef Chow Fun',
    desc: 'Flat rice noodles, charred beef, garlic greens',
    price: 13,
    img: IMG.chowFun,
  },
  {
    id: 'wok-noodle-soup',
    name: 'Wok Noodle Soup',
    desc: 'Rice noodles, egg, crab stick, baby bok choy',
    price: 11,
    img: IMG.noodleBowl,
  },
  {
    id: 'crispy-fried-chicken',
    name: 'Crispy Fried Chicken',
    desc: 'Five pieces, sweet-heat glaze, lettuce',
    price: 10,
    img: IMG.friedChicken,
  },
]

export const menu = [
  { name: 'Chicken Burger', desc: 'Brioche bun, slaw, pickles, house mayo', price: 12, img: IMG.burger },
  { name: 'Egg Fried Rice', desc: 'Jasmine rice, egg, scallion, sesame', price: 10, img: IMG.friedRice },
  { name: 'Tom Yum Soup', desc: 'Lemongrass, lime leaf, chili, coconut cream', price: 8, img: IMG.tomYum },
  { name: 'Beef Pho', desc: 'Clear broth, rice noodles, herbs, spring onion', price: 12, img: IMG.pho },
  { name: 'Crispy Fried Chicken', desc: 'Five pieces, sweet-heat glaze, lettuce', price: 9, img: IMG.friedChicken },
  { name: 'Green Curry Bowl', desc: 'Chicken, Thai eggplant, basil, jasmine rice', price: 13, img: IMG.soup },
  { name: 'Beef Chow Fun', desc: 'Flat rice noodles, charred beef, garlic greens', price: 13, img: IMG.chowFun },
  { name: 'Prawn Chow Mein', desc: 'Yellow noodles, king prawns, bean sprouts', price: 14, img: IMG.soyNoodles },
  { name: 'Steamed Dumplings', desc: 'Pork & chive, ginger-black vinegar dip', price: 9, img: IMG.dumplings },
  { name: 'Thai Iced Tea', desc: 'Condensed milk, crushed ice, star anise', price: 5, img: IMG.icedTea },
]