import type { Locale } from './locales'

/**
 * Names and prices as published on the café's Google menu on 17 December 2026.
 * `en` / `ar` are translations of the name. Colours only drive the illustrations.
 */
export type Kind = 'cup' | 'glass' | 'cookie' | 'cake' | 'muffin' | 'bag'
export type Item = {
  id: string
  name: string
  en?: string
  ar: string
  price: number | null
  kind: Kind
  colors: [string, string]
  glutenFree?: boolean
  vegan?: boolean
  popular?: boolean
}
export type CategoryId = 'hot' | 'cold' | 'tea' | 'signatureHot' | 'signatureCold' | 'pastry' | 'takeaway'

const c = {
  coffee: '#6f4528', crema: '#b9793f', latte: '#d2a679', milk: '#f5ebdd', matcha: '#a9bf6e', choco: '#4f2d1d',
  ube: '#b79ad0', golden: '#e9b44c', blue: '#8fb6d9', rosea: '#e6a3a8', sesame: '#a5a29d', pistachio: '#c3ce9a',
  hazel: '#c99a6b', caramel: '#d8954a', pumpkin: '#e08a3c', vanilla: '#ecd9a8', orange: '#f2a03d', hibiscus: '#c8405c',
  tea: '#b8602c', green: '#c9cf7c', berry: '#c9547a', peach: '#f3b48a', mango: '#f5b83d', blueberry: '#6a6fb0',
  tonic: '#e4edec', chai: '#c48a55', lemon: '#f2d95c', almond: '#e6cfa6', carrot: '#d58a45', velvet: '#a3283a',
  banana: '#dcb46a', peanut: '#c98f45', pecan: '#96592f', raspberry: '#d9486a', passion: '#f0a92e',
}
const i = (
  id: string, name: string, price: number | null, kind: Kind, colors: [string, string], ar: string, more: Partial<Item> = {},
): Item => ({ id, name, price, kind, colors, ar, ...more })

export const menu: { id: CategoryId; items: Item[] }[] = [
  {
    id: 'hot',
    items: [
      i('ristretto', 'Ristretto', 2.5, 'cup', [c.coffee, c.crema], 'ريستريتو'),
      i('espresso', 'Espresso', 3, 'cup', [c.coffee, c.crema], 'إسبريسو', { popular: true }),
      i('americano', 'Americano', 4, 'cup', [c.choco, c.crema], 'أمريكانو'),
      i('macchiato', 'Macchiato', 3.5, 'cup', [c.crema, c.milk], 'ماكياتو'),
      i('cortado', 'Cortado', 4.5, 'cup', [c.crema, c.milk], 'كورتادو'),
      i('cappuccino-latte', 'Cappuccino / Latte', 5, 'cup', [c.latte, c.milk], 'كابتشينو / لاتيه'),
      i('flat-white', 'Flat White', 5, 'cup', [c.latte, c.milk], 'فلات وايت'),
      i('matcha-latte', 'Matcha Latte', 6, 'cup', [c.matcha, c.milk], 'ماتشا لاتيه'),
      i('mocha', 'Mocha', 5.5, 'cup', [c.choco, c.milk], 'موكا'),
      i('chai-latte', 'Chai Latte', 5.5, 'cup', [c.chai, c.milk], 'شاي لاتيه'),
      i('chocolat-chaud-noisette', 'Chocolat Chaud Noisette', 6, 'cup', [c.choco, c.hazel], 'شوكولاتة ساخنة بالبندق', { en: 'Hazelnut hot chocolate' }),
      i('chocolat-chaud', 'Chocolat Chaud', 5.5, 'cup', [c.choco, c.milk], 'شوكولاتة ساخنة', { en: 'Hot chocolate' }),
    ],
  },
  {
    id: 'cold',
    items: [
      i('cold-brew', 'Cold Brew', 5.5, 'glass', [c.choco, c.coffee], 'قهوة منقوعة باردة'),
      i('iced-americano', 'Iced Americano', 4.5, 'glass', [c.coffee, c.crema], 'أمريكانو مثلج'),
      i('freddo-espresso', 'Freddo Espresso', 5.5, 'glass', [c.coffee, c.latte], 'فريدو إسبريسو'),
      i('freddo-cappuccino', 'Freddo Cappuccino', 6, 'glass', [c.coffee, c.milk], 'فريدو كابتشينو'),
      i('iced-tea', 'Iced Tea', 5.5, 'glass', [c.tea, c.orange], 'شاي مثلج'),
      i('fresh-orange-juice', 'Fresh Orange Juice', 5.5, 'glass', [c.orange, c.mango], 'عصير برتقال طازج'),
      i('iced-hibiscus-orange', 'Iced Hibiscus Orange', 5.5, 'glass', [c.hibiscus, c.orange], 'كركديه مثلج بالبرتقال'),
      i('iced-latte', 'Iced Latte', 5.5, 'glass', [c.milk, c.crema], 'لاتيه مثلج'),
      i('iced-matcha', 'Iced Matcha', 6, 'glass', [c.milk, c.matcha], 'ماتشا مثلج'),
      i('iced-chai', 'Iced Chai', 6, 'glass', [c.milk, c.chai], 'شاي لاتيه مثلج'),
      i('iced-chocolate', 'Iced Chocolate', 6, 'glass', [c.milk, c.choco], 'شوكولاتة مثلجة'),
      i('iced-mocha', 'Iced Mocha', 6, 'glass', [c.choco, c.milk], 'موكا مثلج'),
    ],
  },
  {
    id: 'tea',
    items: [
      i('the-noir-london-7am', 'Thé Noir London 7AM', 5, 'cup', [c.tea, c.tea], 'شاي أسود «London 7AM»', { en: 'Black tea “London 7AM”' }),
      i('the-vert-vent-en-poupe', 'Thé Vert : Le Vent En Poupe', 5, 'cup', [c.green, c.green], 'شاي أخضر «Le Vent En Poupe»', { en: 'Green tea “Le Vent En Poupe”' }),
    ],
  },
  {
    id: 'signatureHot',
    items: [
      i('ube-latte', 'Ube Latte', 6.5, 'cup', [c.ube, c.milk], 'أوبي لاتيه'),
      i('pumpkin-spice-latte', 'Pumpkin Spice Latte', 6.5, 'cup', [c.pumpkin, c.milk], 'لاتيه اليقطين المتبّل'),
      i('rosea-latte', 'Roséa Latte', 6.5, 'cup', [c.rosea, c.milk], 'روزيا لاتيه'),
      i('black-sesame-latte', 'Black Sesame Latte', 6.5, 'cup', [c.sesame, c.milk], 'لاتيه السمسم الأسود'),
      i('golden-latte', 'Golden Latte', 6.5, 'cup', [c.golden, c.milk], 'جولدن لاتيه'),
      i('latte-noisette', 'Latte Noisette', 6.5, 'cup', [c.hazel, c.milk], 'لاتيه البندق', { en: 'Hazelnut latte' }),
      i('pistachio-latte', 'Pistachio Latte', 6.5, 'cup', [c.pistachio, c.milk], 'لاتيه الفستق'),
      i('matcha-vanille', 'Matcha Vanille', 6, 'cup', [c.matcha, c.vanilla], 'ماتشا بالفانيليا', { en: 'Vanilla matcha' }),
      i('vanilla-latte', 'Vanilla Latte', 6, 'cup', [c.vanilla, c.milk], 'لاتيه الفانيليا'),
      i('caramel-latte', 'Caramel Latte', 6, 'cup', [c.caramel, c.milk], 'لاتيه الكراميل', { popular: true }),
      i('blue-latte', 'Blue Latte', 6.5, 'cup', [c.blue, c.milk], 'بلو لاتيه'),
    ],
  },
  {
    id: 'signatureCold',
    items: [
      i('iced-ube-latte', 'Iced Ube Latte', 6.5, 'glass', [c.milk, c.ube], 'أوبي لاتيه مثلج'),
      i('iced-matcha-berry', 'Iced Matcha Berry', 6.5, 'glass', [c.berry, c.matcha], 'ماتشا مثلج بالتوت', { popular: true }),
      i('iced-matcha-peche', 'Iced Matcha Pêche', 6.5, 'glass', [c.peach, c.matcha], 'ماتشا مثلج بالخوخ', { en: 'Iced peach matcha' }),
      i('iced-matcha-mango', 'Iced Matcha Mango', 6.5, 'glass', [c.mango, c.matcha], 'ماتشا مثلج بالمانجو', { popular: true }),
      i('iced-matcha-myrtille', 'Iced Matcha Myrtille', 6.5, 'glass', [c.blueberry, c.matcha], 'ماتشا مثلج بالتوت الأزرق', { en: 'Iced blueberry matcha' }),
      i('blue-iced-latte', 'Blue Iced Latte', 6.5, 'glass', [c.milk, c.blue], 'بلو لاتيه مثلج'),
      i('iced-rosea-latte', 'Iced Roséa Latte', 6.5, 'glass', [c.milk, c.rosea], 'روزيا لاتيه مثلج'),
      i('iced-vanilla-latte', 'Iced Vanilla Latte', 6, 'glass', [c.vanilla, c.latte], 'لاتيه الفانيليا المثلج'),
      i('iced-caramel-macchiato', 'Iced Caramel Macchiato', 6, 'glass', [c.milk, c.caramel], 'كراميل ماكياتو مثلج'),
      i('iced-pistachio-latte', 'Iced Pistachio Latte', 6.5, 'glass', [c.pistachio, c.latte], 'لاتيه الفستق المثلج'),
      i('iced-latte-noisette', 'Iced Latte Noisette', 6.5, 'glass', [c.milk, c.hazel], 'لاتيه البندق المثلج', { en: 'Iced hazelnut latte' }),
      i('matcha-iced-vanilla', 'Matcha Iced Vanilla', 6.5, 'glass', [c.vanilla, c.matcha], 'ماتشا مثلج بالفانيليا'),
      i('matcha-tonic', 'Matcha Tonic', 6.5, 'glass', [c.tonic, c.matcha], 'ماتشا تونيك'),
      i('espresso-tonic', 'Espresso Tonic', 6, 'glass', [c.tonic, c.coffee], 'إسبريسو تونيك'),
      i('berry-tonic', 'Berry Tonic', 6.5, 'glass', [c.tonic, c.berry], 'تونيك التوت'),
    ],
  },
  {
    id: 'pastry',
    items: [
      i('cake-orange', 'Cake Orange Sans Gluten', 5, 'cake', [c.orange, c.almond], 'كيك البرتقال', { en: 'Orange cake', glutenFree: true }),
      i('madeleine-pistache', 'Madeleine Pistache Fourrée Chocolat Noisette', 3.5, 'muffin', [c.pistachio, c.choco], 'مادلين الفستق محشوة بشوكولاتة البندق', { en: 'Pistachio madeleine filled with hazelnut chocolate' }),
      i('mi-cuit-chocolat-pistache', 'Mi-Cuit Chocolat Pistache', 4.5, 'muffin', [c.choco, c.pistachio], 'كيك شوكولاتة طري بالفستق', { en: 'Soft-centred chocolate and pistachio cake' }),
      i('financier-praline', 'Financier Praliné Chocolat Sans Gluten', 5, 'cake', [c.hazel, c.choco], 'فينانسييه برالين وشوكولاتة', { en: 'Praline chocolate financier', glutenFree: true }),
      i('cookie-pistache', 'Cookie Pistache Sans Gluten', 4.9, 'cookie', [c.pistachio, c.green], 'كوكي الفستق', { en: 'Pistachio cookie', glutenFree: true }),
      i('brioche-perdue', 'Brioche Perdue Fourrée Caramel', 4.9, 'cake', [c.banana, c.caramel], 'بريوش محمّص محشو بالكراميل', { en: 'Caramel-filled brioche French toast' }),
      i('sesamiko', 'Sesamiko Vegan Sans Gluten', 3.5, 'cookie', [c.sesame, c.milk], 'سيساميكو', { en: 'Sesamiko', glutenFree: true, vegan: true }),
      i('cake-passion', 'Cake Fruit De La Passion Sans Gluten', 4.9, 'cake', [c.passion, c.vanilla], 'كيك الباشن فروت', { en: 'Passion fruit cake', glutenFree: true }),
      i('cake-amande', 'Cake Amande Sans Gluten', 4.9, 'cake', [c.almond, c.hazel], 'كيك اللوز', { en: 'Almond cake', glutenFree: true }),
      i('carrot-cake', 'Carrot Cake', 4.9, 'cake', [c.carrot, c.milk], 'كيك الجزر'),
      i('cake-marbre', 'Cake Marbré', 4.5, 'cake', [c.vanilla, c.choco], 'كيك رخامي', { en: 'Marble cake', popular: true }),
      i('banana-bread', 'Banana Bread', 4.9, 'cake', [c.banana, c.pecan], 'خبز الموز'),
      i('finger-cake', 'Finger Cake Choco Noisette', 4.5, 'cake', [c.choco, c.hazel], 'فينغر كيك شوكولاتة وبندق', { en: 'Chocolate hazelnut finger cake' }),
      i('cookie-matcha-noir', 'Cookie Matcha Chocolat Noir Sans Gluten', 4.9, 'cookie', [c.matcha, c.choco], 'كوكي ماتشا وشوكولاتة داكنة', { en: 'Matcha and dark chocolate cookie', glutenFree: true }),
      i('cookie-red-velvet', 'Cookie Red Velvet Sans Gluten', 4.5, 'cookie', [c.velvet, c.milk], 'كوكي ريد فيلفت', { en: 'Red velvet cookie', glutenFree: true }),
      i('cookie-noisette', 'Cookie Noisette', 4.5, 'cookie', [c.hazel, c.pecan], 'كوكي البندق', { en: 'Hazelnut cookie' }),
      i('cookie-matcha-blanc', 'Cookie Matcha Chocolat Blanc', 4.9, 'cookie', [c.matcha, c.milk], 'كوكي ماتشا وشوكولاتة بيضاء', { en: 'Matcha and white chocolate cookie' }),
      i('cookie-framboise', 'Cookie Framboise Chocolat Blanc', 4.5, 'cookie', [c.almond, c.raspberry], 'كوكي توت العليق وشوكولاتة بيضاء', { en: 'Raspberry and white chocolate cookie' }),
      i('cookie-pecan', 'Cookie Noix De Pécan', 4.5, 'cookie', [c.banana, c.pecan], 'كوكي جوز البيكان', { en: 'Pecan cookie' }),
      i('cookie-peanut', 'Cookie Peanut Butter', 4.5, 'cookie', [c.peanut, c.almond], 'كوكي زبدة الفول السوداني', { en: 'Peanut butter cookie' }),
      i('cookie-trio', 'Cookie Trio Chocolat', 4.5, 'cookie', [c.pecan, c.choco], 'كوكي ثلاثي الشوكولاتة', { en: 'Triple chocolate cookie' }),
      i('muffin-pistache', 'Muffin Pistache', 4.5, 'muffin', [c.pistachio, c.matcha], 'مافن الفستق', { en: 'Pistachio muffin', popular: true }),
      i('muffin-myrtille', 'Muffin Myrtille', 4.2, 'muffin', [c.banana, c.blueberry], 'مافن التوت الأزرق', { en: 'Blueberry muffin' }),
      i('tartelette-citron', 'Tartelette Citron', 3.9, 'cookie', [c.lemon, c.vanilla], 'تارت الليمون الصغيرة', { en: 'Lemon tartlet' }),
      i('cake-pistache-amande', 'Cake Pistache Amande', 4.5, 'cake', [c.pistachio, c.almond], 'كيك الفستق واللوز', { en: 'Pistachio almond cake', popular: true }),
      i('cake-citron-pavot', 'Cake Citron Pavot', 4.5, 'cake', [c.lemon, c.sesame], 'كيك الليمون وبذور الخشخاش', { en: 'Lemon poppy seed cake' }),
    ],
  },
  {
    id: 'takeaway',
    items: [
      i('cafe-250', 'Café De Spécialité En Grains Ou Moulu, 250 g', null, 'bag', [c.latte, c.choco], 'قهوة مختصة حبوب أو مطحونة، 250 غ', { en: 'Speciality coffee, beans or ground, 250 g' }),
      i('cafe-1kg', 'Café De Spécialité En Grains Ou Moulu, 1 kg', null, 'bag', [c.crema, c.choco], 'قهوة مختصة حبوب أو مطحونة، 1 كغ', { en: 'Speciality coffee, beans or ground, 1 kg' }),
      i('matcha-100', 'Matcha Japonais Premium Bio, 100 g', null, 'bag', [c.matcha, c.milk], 'ماتشا ياباني عضوي فاخر، 100 غ', { en: 'Premium organic Japanese matcha, 100 g' }),
    ],
  },
]

export const allItems = menu.flatMap((m) => m.items)
export const item = (id: string) => allItems.find((x) => x.id === id)!
export const itemName = (it: Item, lang: Locale) => (lang === 'ar' ? it.ar : lang === 'en' ? (it.en ?? it.name) : it.name)
export const price = (p: number, lang: Locale) =>
  lang === 'en' ? `€${p.toFixed(2)}` : lang === 'fr' ? `${p.toFixed(2).replace('.', ',')} €` : `${p.toFixed(2)} €`
export const heroDrinks = [
  'matcha-latte', 'ube-latte', 'golden-latte', 'blue-latte', 'rosea-latte', 'pistachio-latte', 'black-sesame-latte',
].map(item)
