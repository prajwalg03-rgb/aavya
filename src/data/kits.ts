import type { Kit, KitItem } from './types';

/** Contents and prices are placeholders until Aavya's product list is ready. */

const basics: KitItem[] = [
  { name: 'Arishina (turmeric)', quantity: '50 g' },
  { name: 'Kumkuma', quantity: '50 g' },
  { name: 'Akshate (rice)', quantity: '100 g' },
  { name: 'Agarbatti', quantity: '20 sticks' },
  { name: 'Camphor', quantity: '25 g' },
  { name: 'Cotton wicks', quantity: '30' },
];

export const kits: Kit[] = [
  {
    id: 'sankranti',
    name: 'Sankranti ellu bella kit',
    priceInr: 499,
    packed: [
      { name: 'Ellu bella mix', quantity: '500 g' },
      { name: 'Sakkare acchu (sugar figures)', quantity: '12' },
      { name: 'Gift pouches', quantity: '10' },
      ...basics,
    ],
    fresh: ['Sugarcane', 'Bananas', 'Yelachi hannu', 'Flowers'],
  },
  {
    id: 'surya',
    name: 'Surya pooja kit',
    priceInr: 349,
    packed: [{ name: 'Copper arghya cup', quantity: '1' }, { name: 'Red sandal powder', quantity: '20 g' }, ...basics],
    fresh: ['Ekka leaves, 7', 'Red flowers', 'Milk'],
  },
  {
    id: 'shivaratri',
    name: 'Shivaratri abhisheka kit',
    priceInr: 599,
    packed: [
      { name: 'Vibhuti', quantity: '100 g' },
      { name: 'Honey', quantity: '100 g' },
      { name: 'Ghee', quantity: '100 ml' },
      { name: 'Rudraksha mala', quantity: '1' },
      ...basics,
    ],
    fresh: ['Bilva leaves', 'Milk and curd', 'Coconut', 'White flowers'],
  },
  {
    id: 'ugadi',
    name: 'Ugadi bevu bella kit',
    priceInr: 449,
    packed: [
      { name: 'Organic jaggery', quantity: '250 g' },
      { name: 'Sesame oil for the bath', quantity: '100 ml' },
      { name: 'Rangoli powder', quantity: '4 colours' },
      { name: 'Panchanga booklet', quantity: '1' },
      ...basics,
    ],
    fresh: ['Neem flowers and leaves', 'Mango leaves', 'Raw mango', 'Flowers'],
  },
  {
    id: 'rama-navami',
    name: 'Rama Navami panaka kit',
    priceInr: 399,
    packed: [
      { name: 'Panaka mix (jaggery, ginger, cardamom)', quantity: '250 g' },
      { name: 'Rama pattabhisheka print', quantity: '1' },
      ...basics,
    ],
    fresh: ['Tulasi', 'Moong dal and cucumber', 'Buttermilk', 'Flowers'],
  },
  {
    id: 'lakshmi',
    name: 'Lakshmi Narayana pooja kit',
    priceInr: 549,
    packed: [{ name: 'Lotus seed mala', quantity: '1' }, { name: 'Brass deepa', quantity: '1' }, ...basics],
    fresh: ['Lotus or red flowers', 'Tulasi', 'Fruit', 'Milk'],
  },
  {
    id: 'bheemana',
    name: 'Bheemana Amavasya deepa kit',
    priceInr: 499,
    packed: [
      { name: 'Clay deepa pair', quantity: '1 pair' },
      { name: 'Gowri dara (sacred thread)', quantity: '9' },
      { name: 'Lamp oil', quantity: '200 ml' },
      ...basics,
    ],
    fresh: ['Betel leaves and nuts', 'Coconut', 'Flowers', 'Wheat flour for kadubu'],
  },
  {
    id: 'naga',
    name: 'Naga pooja kit',
    priceInr: 399,
    packed: [
      { name: 'Clay naga', quantity: '1' },
      { name: 'Gejje vastra (cotton garland)', quantity: '2' },
      { name: 'Puffed rice', quantity: '100 g' },
      ...basics,
    ],
    fresh: ['Milk', 'Coconut', 'Hingara or other white flowers', 'Bananas'],
  },
  {
    id: 'varamahalakshmi',
    name: 'Varamahalakshmi kalasha kit',
    priceInr: 1299,
    packed: [
      { name: 'Lakshmi face for the kalasha', quantity: '1' },
      { name: 'Kalasha saree', quantity: '1' },
      { name: 'Dora (yellow thread)', quantity: '9' },
      { name: 'Bangles and blouse piece for tamboola', quantity: '5 sets' },
      ...basics,
    ],
    fresh: ['Coconut', 'Mango and betel leaves', 'Lotus and jasmine', 'Five kinds of fruit'],
  },
  {
    id: 'krishna',
    name: 'Krishna Janmashtami kit',
    priceInr: 649,
    packed: [
      { name: 'Small wooden cradle', quantity: '1' },
      { name: 'Footprint stencil', quantity: '1' },
      { name: 'Flute and peacock feather', quantity: '1 set' },
      ...basics,
    ],
    fresh: ['Butter', 'Avalakki and curd', 'Tulasi', 'Flowers'],
  },
  {
    id: 'gowri-ganesha',
    name: 'Gowri Ganesha kit',
    priceInr: 1499,
    packed: [
      { name: 'Clay Gowri and Ganesha', quantity: '1 pair' },
      { name: 'Mora for baagina', quantity: '2' },
      { name: 'Gowri dara (sacred thread)', quantity: '16' },
      { name: 'Janivara', quantity: '2' },
      { name: 'Gejje vastra (cotton garland)', quantity: '4' },
      ...basics,
    ],
    fresh: ['Garike, 21 blades', 'Red hibiscus', 'Coconut and jaggery for kadubu', 'Mango leaves'],
  },
  {
    id: 'navaratri',
    name: 'Navaratri kalasha kit',
    priceInr: 999,
    packed: [
      { name: 'Copper kalasha', quantity: '1' },
      { name: 'Nine-grain set', quantity: '1' },
      { name: 'Red cloth for the gombe steps', quantity: '3 m' },
      { name: 'Akhanda deepa wicks', quantity: '10' },
      ...basics,
    ],
    fresh: ['Coconut', 'Mango leaves', 'Flowers for each day', 'Fruit'],
  },
  {
    id: 'ayudha',
    name: 'Ayudha Pooja kit',
    priceInr: 599,
    packed: [
      { name: 'Vehicle garland, cloth', quantity: '1' },
      { name: 'Sandal paste', quantity: '50 g' },
      { name: 'Dhoopa cups', quantity: '12' },
      ...basics,
    ],
    fresh: ['Ash gourd', 'Lemons, 4 for each vehicle', 'Marigold', 'Banana stems', 'Banni leaves'],
  },
  {
    id: 'deepavali',
    name: 'Deepavali deepa kit',
    priceInr: 899,
    packed: [
      { name: 'Clay deepas', quantity: '24' },
      { name: 'Lamp oil', quantity: '500 ml' },
      { name: 'Lakshmi Ganesha print', quantity: '1' },
      { name: 'Oil bath powder', quantity: '100 g' },
      { name: 'Rangoli powder', quantity: '6 colours' },
      ...basics,
    ],
    fresh: ['Marigold and lotus', 'Betel leaves and nuts', 'Fruit', 'Sweets'],
  },
  {
    id: 'tulasi',
    name: 'Tulasi vivaha kit',
    priceInr: 549,
    packed: [
      { name: 'Small saree for Tulasi', quantity: '1' },
      { name: 'Mangalasutra and bangles', quantity: '1 set' },
      { name: 'Clay deepas', quantity: '12' },
      ...basics,
    ],
    fresh: ['Nelli (amla) branch', 'Sugarcane', 'Flowers', 'Avalakki'],
  },
];

export function kitById(id: string): Kit | undefined {
  return kits.find((kit) => kit.id === id);
}
