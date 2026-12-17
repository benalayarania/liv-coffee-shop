import type { Locale } from './locales'

const fr = {
  demo: 'Démo non officielle : proposition de site, réalisée sans lien avec LIV Coffee Shop.',
  meta: {
    home: { title: 'LIV Coffee Shop, café de spécialité à Bastille, Paris 4e', desc: 'Café de spécialité, matchas et lattes signature au 44 boulevard Henri IV, Paris 4e. Carte avec prix, horaires et itinéraire.' },
    menu: { title: 'La carte', desc: 'La carte complète de LIV Coffee Shop : cafés, matchas, boissons signature et pâtisseries, avec les prix.' },
    about: { title: 'Notre histoire', desc: 'LIV, pour la joie de vivre : le lieu, les tasses et l’esprit du coffee shop du boulevard Henri IV.' },
    gallery: { title: 'Galerie', desc: 'LIV Coffee Shop en images : la salle, les tasses, le matcha et la Golden Cup 2027.' },
    visit: { title: 'Venir chez LIV', desc: 'Adresse, horaires, itinéraire et contact de LIV Coffee Shop, 44 boulevard Henri IV, 75004 Paris.' },
  },
  nav: { home: 'Accueil', menu: 'La carte', about: 'Notre histoire', gallery: 'Galerie', visit: 'Venir', open: 'Ouvrir le menu', close: 'Fermer le menu', language: 'Langue', skip: 'Aller au contenu', main: 'Navigation principale' },
  hero: {
    title: 'La joie de vivre, à boire.',
    text: 'Café de spécialité et boissons signature, à deux pas de la place de la Bastille.',
    menu: 'Voir la carte', story: 'Notre histoire', map: 'Nous trouver', pick: 'Choisissez une boisson', cup: 'Illustration d’une tasse : {name}',
  },
  story: {
    title: 'LIV, comme la joie de vivre',
    lead: 'On nourrit les gens avant de nourrir le fil. C’est ainsi que LIV se présente, et c’est ce que l’on ressent en entrant.',
    room: 'Levez les yeux : le plafond blanc est couvert de rosaces en plâtre. Autour, des piliers de pierre brute, de grands voilages, un comptoir arrondi éclairé par en dessous et des tabourets en bois autour de tables que l’on partage.',
    cups: 'Le café est de spécialité : espresso, filtre, V60. Les lattes signature, eux, se reconnaissent à leur couleur : vert matcha, violet ube, jaune doré, bleu. Ils arrivent dans des tasses gravées « liV », sur un plateau en bois.',
    more: 'Découvrir le lieu',
    facts: [['Golden Cup 2027', 'La plaque est à voir sur notre Instagram.'], ['Wi-Fi gratuit', 'On peut y travailler sur son ordinateur.'], ['Chiens bienvenus', 'En salle comme en terrasse.'], ['Accès de plain-pied', 'Entrée et places accessibles en fauteuil.']],
    practical: 'Bon à savoir',
    originTitle: 'Là où le café rencontre l’âme',
    origin: 'LIV a ouvert boulevard Henri IV en mai 2025, pensé comme un lieu de pause, de rencontre et de reconnexion.',
    crane: 'Son emblème est une grue, oiseau migrateur, symbole de passage, de liberté et de quête. L’identité de la maison est signée Studio Impulso.',
  },
  special: { title: 'Le nuancier', text: 'Chaque boisson signature a sa couleur. Touchez-en une pour la voir de plus près.', all: 'Toutes les boissons signature' },
  menu: {
    title: 'La carte', text: '{n} boissons et douceurs, aux prix affichés par la maison.', popular: 'Les plus demandés', popularText: 'Ceux que Google signale comme populaires chez LIV.',
    full: 'Voir toute la carte', search: 'Chercher dans la carte', none: 'Rien ne correspond à « {q} ».', clear: 'Effacer la recherche', gf: 'Sans gluten', vegan: 'Vegan', popularTag: 'Populaire', ask: 'Prix en boutique', filter: 'Sans gluten seulement', cats: 'Catégories',
    note: 'Prix relevés sur la fiche Google de LIV le 17 décembre 2026. La carte en boutique fait foi. Pour toute allergie, demandez conseil à l’équipe.',
    categories: { hot: 'Classiques chauds', cold: 'Classiques froids', tea: 'Thés', signatureHot: 'Signatures chaudes', signatureCold: 'Signatures froides', pastry: 'Pâtisseries', takeaway: 'À emporter : café et matcha' },
  },
  gallery: {
    title: 'LIV en images', text: 'Les vraies photos viennent du compte Instagram de la maison.', all: 'Voir la galerie', load: 'Afficher les photos Instagram', consent: 'En les affichant, vous chargez du contenu d’Instagram, qui peut déposer des cookies.', onInstagram: 'Ouvrir sur Instagram', onMaps: 'Voir toutes les photos sur Google Maps', illustration: 'Illustration', drawn: 'Le lieu, dessiné', drawnText: 'Illustrations inspirées de la salle, en attendant les photos de la maison.', google: 'Photos Google Maps', loadGoogle: 'Afficher les photos Google', photoBy: 'Photo :', error: 'Les photos n’ont pas pu être chargées.', close: 'Fermer', prev: 'Image précédente', next: 'Image suivante', enlarge: 'Agrandir', own: 'Photos de la maison',
    posts: { storefront: 'La façade, boulevard Henri IV', cupping: 'Une dégustation au comptoir', croissants: 'Les croissants à la sortie du four', window: 'La banquette près de la fenêtre', reading: 'Un café et un livre', goldencup: 'La plaque Golden Cup 2027' },
    photos: { 'photo-01': 'Entre amis autour d’un latte', 'photo-02': 'Une pause près de la fenêtre', 'photo-03': 'Café filtre, servi sur plateau', 'photo-04': 'Latte matcha et cake au matcha', 'photo-05': 'L’enseigne, sur le trottoir', 'photo-06': 'Un latte glacé en préparation', 'photo-07': 'La plaque Golden Cup 2027', 'photo-08': 'La remise du Golden Cup 2027', emblem: 'L’emblème de LIV, une grue' },
    scenes: { ceiling: 'Le plafond de rosaces', bar: 'Le comptoir en pierre', tray: 'Trois lattes sur leur plateau', window: 'La table près des voilages' },
  },
  reviews: {
    title: 'Ce que disent les clients', outOf: 'sur 5', count: '{n} avis Google', asOf: 'Relevé le 17 décembre 2026', live: 'Avis fournis par Google', topics: 'Les mots qui reviennent dans les avis', mentions: '{n} mentions', all: 'Lire tous les avis sur Google', write: 'Laisser un avis', loading: 'Chargement des avis', error: 'Les avis en direct ne sont pas disponibles pour le moment.', more: 'Lire la suite', less: 'Réduire', stars: '{n} étoiles sur 5',
    words: { matcha: 'matcha', staff: 'accueil chaleureux', pastries: 'pâtisseries', owner: 'patron sympathique', coffee: 'café de spécialité', pistachio: 'latte pistache', laptop: 'idéal avec un ordinateur', decor: 'décor minimaliste' },
  },
  visit: {
    title: 'Venir chez LIV', near: 'À deux pas de la place de la Bastille', address: 'Adresse', coords: 'Coordonnées GPS', copy: 'Copier', copied: 'Copié', directions: 'Itinéraire', maps: 'Ouvrir dans Google Maps', mapLoad: 'Afficher la carte', mapConsent: 'La carte est fournie par Google, qui peut déposer des cookies.', mapTitle: 'Carte Google Maps de LIV Coffee Shop',
    hours: 'Horaires', open: 'Ouvert, ferme à {t}', closed: 'Fermé, ouvre {d} à {t}', today: 'aujourd’hui', tomorrow: 'demain', hoursNote: 'Les horaires peuvent changer les jours fériés.', days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    services: 'Sur place', serviceList: ['Sur place et à emporter', 'Terrasse', 'Petit-déjeuner', 'Wi-Fi gratuit', 'Carte bancaire et sans contact', 'Accessible en fauteuil roulant', 'Chiens acceptés'],
  },
  contact: {
    title: 'Nous écrire', text: 'Le plus simple est de nous écrire sur Instagram.', message: 'Écrire sur Instagram', follow: 'Suivre', phone: 'Téléphone', whatsapp: 'WhatsApp', email: 'E-mail',
    name: 'Votre nom', yourEmail: 'Votre e-mail', body: 'Votre message', send: 'Envoyer', sending: 'Envoi en cours', off: 'Le formulaire n’est pas encore relié à une boîte mail. Écrivez-nous sur Instagram en attendant.',
    sent: 'Message envoyé. Merci, à très bientôt.', failed: 'Le message n’est pas parti. Réessayez ou écrivez-nous sur Instagram.', limited: 'Trop de messages envoyés. Réessayez dans quelques minutes.', invalid: 'Vérifiez les champs signalés.',
    errors: { name: 'Indiquez votre nom (2 caractères minimum).', email: 'Indiquez un e-mail valide, par exemple nom@exemple.fr.', message: 'Écrivez au moins 10 caractères.' },
    privacy: 'Vos coordonnées servent uniquement à vous répondre.',
  },
  footer: { hours: 'Horaires', week: 'Lundi au vendredi', weekend: 'Samedi et dimanche', rights: 'Tous droits réservés.' },
  notFound: { title: 'Cette page n’est pas à la carte', text: 'L’adresse a changé ou n’existe pas.', back: 'Retour à l’accueil' },
  error: { title: 'Un problème est survenu', text: 'La page n’a pas pu s’afficher.', retry: 'Réessayer' },
}
export type Dict = typeof fr

const en: Dict = {
  demo: 'Unofficial demo: a website proposal, not affiliated with LIV Coffee Shop.',
  meta: {
    home: { title: 'LIV Coffee Shop, speciality coffee near Bastille, Paris', desc: 'Speciality coffee, matcha and signature lattes at 44 boulevard Henri IV, Paris 4e. Menu with prices, opening hours and directions.' },
    menu: { title: 'Menu', desc: 'The full LIV Coffee Shop menu: coffee, matcha, signature drinks and pastries, with prices.' },
    about: { title: 'Our story', desc: 'LIV, for the joy of living: the room, the cups and the spirit of the coffee shop on boulevard Henri IV.' },
    gallery: { title: 'Gallery', desc: 'LIV Coffee Shop in pictures: the room, the cups, the matcha and the Golden Cup 2027.' },
    visit: { title: 'Visit LIV', desc: 'Address, opening hours, directions and contact for LIV Coffee Shop, 44 boulevard Henri IV, 75004 Paris.' },
  },
  nav: { home: 'Home', menu: 'Menu', about: 'Our story', gallery: 'Gallery', visit: 'Visit', open: 'Open menu', close: 'Close menu', language: 'Language', skip: 'Skip to content', main: 'Main navigation' },
  hero: {
    title: 'The joy of living, by the cup.',
    text: 'Speciality coffee and signature drinks, a short walk from Place de la Bastille.',
    menu: 'Explore the menu', story: 'Discover our story', map: 'Find us', pick: 'Pick a drink', cup: 'Illustration of a cup: {name}',
  },
  story: {
    title: 'LIV, for the joy of living',
    lead: 'We feed people before we feed the feed. That is how LIV introduces itself, and it is how the place feels when you walk in.',
    room: 'Look up: the white ceiling is covered in plaster rosettes. Around you are raw stone pillars, long sheer curtains, a curved counter lit from below, and wooden stools around tables made for sharing.',
    cups: 'The coffee is speciality: espresso, filter, V60. The signature lattes you can tell by colour: matcha green, ube purple, golden yellow, blue. They come in cups embossed “liV”, on a wooden tray.',
    more: 'See the place',
    facts: [['Golden Cup 2027', 'See the plaque on our Instagram.'], ['Free Wi-Fi', 'You can work here on your laptop.'], ['Dogs welcome', 'Inside and on the terrace.'], ['Step-free access', 'Wheelchair-accessible entrance and seating.']],
    practical: 'Good to know',
    originTitle: 'Where coffee meets the soul',
    origin: 'LIV opened on boulevard Henri IV in May 2025, as a place to pause, meet and reconnect.',
    crane: 'Its emblem is a crane, a migratory bird that stands for transition, freedom and quest. Studio Impulso designed the house’s identity.',
  },
  special: { title: 'The colour chart', text: 'Every signature drink has its own colour. Tap one for a closer look.', all: 'All signature drinks' },
  menu: {
    title: 'The menu', text: '{n} drinks and bakes, at the prices the house publishes.', popular: 'Most popular', popularText: 'The ones Google marks as popular at LIV.',
    full: 'See the full menu', search: 'Search the menu', none: 'Nothing matches “{q}”.', clear: 'Clear search', gf: 'Gluten-free', vegan: 'Vegan', popularTag: 'Popular', ask: 'Price in store', filter: 'Gluten-free only', cats: 'Categories',
    note: 'Prices read from LIV’s Google listing on 17 December 2026. The menu in store prevails. For any allergy, please ask the team.',
    categories: { hot: 'Hot classics', cold: 'Cold classics', tea: 'Teas', signatureHot: 'Hot signatures', signatureCold: 'Iced signatures', pastry: 'Pastries', takeaway: 'To take home: coffee and matcha' },
  },
  gallery: {
    title: 'LIV in pictures', text: 'The real photos come from the house’s own Instagram account.', all: 'See the gallery', load: 'Show the Instagram photos', consent: 'Showing them loads content from Instagram, which may set cookies.', onInstagram: 'Open on Instagram', onMaps: 'See all photos on Google Maps', illustration: 'Illustration', drawn: 'The place, drawn', drawnText: 'Illustrations based on the room, until the house adds its own photos.', google: 'Google Maps photos', loadGoogle: 'Show the Google photos', photoBy: 'Photo:', error: 'The photos could not be loaded.', close: 'Close', prev: 'Previous image', next: 'Next image', enlarge: 'Enlarge', own: 'Photos from the house',
    posts: { storefront: 'The storefront on boulevard Henri IV', cupping: 'A tasting at the counter', croissants: 'Croissants fresh from the oven', window: 'The bench by the window', reading: 'A coffee and a book', goldencup: 'The Golden Cup 2027 plaque' },
    photos: { 'photo-01': 'Friends around a latte', 'photo-02': 'A pause by the window', 'photo-03': 'Filter coffee, served on a tray', 'photo-04': 'Matcha latte and matcha cake', 'photo-05': 'The sign on the pavement', 'photo-06': 'An iced latte in the making', 'photo-07': 'The Golden Cup 2027 plaque', 'photo-08': 'Receiving the Golden Cup 2027', emblem: 'The LIV emblem, a crane' },
    scenes: { ceiling: 'The rosette ceiling', bar: 'The stone counter', tray: 'Three lattes on their tray', window: 'The table by the curtains' },
  },
  reviews: {
    title: 'What customers say', outOf: 'out of 5', count: '{n} Google reviews', asOf: 'As of 17 December 2026', live: 'Reviews provided by Google', topics: 'Words that keep coming up in reviews', mentions: '{n} mentions', all: 'Read all reviews on Google', write: 'Leave a review', loading: 'Loading reviews', error: 'Live reviews are not available right now.', more: 'Read more', less: 'Show less', stars: '{n} out of 5 stars',
    words: { matcha: 'matcha', staff: 'welcoming staff', pastries: 'pastries', owner: 'friendly owner', coffee: 'specialty coffee', pistachio: 'pistachio latte', laptop: 'laptop friendly', decor: 'minimalist decor' },
  },
  visit: {
    title: 'Visit LIV', near: 'A short walk from Place de la Bastille', address: 'Address', coords: 'GPS coordinates', copy: 'Copy', copied: 'Copied', directions: 'Get directions', maps: 'Open in Google Maps', mapLoad: 'Show the map', mapConsent: 'The map is provided by Google, which may set cookies.', mapTitle: 'Google Map of LIV Coffee Shop',
    hours: 'Opening hours', open: 'Open, closes at {t}', closed: 'Closed, opens {d} at {t}', today: 'today', tomorrow: 'tomorrow', hoursNote: 'Hours may differ on public holidays.', days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    services: 'On site', serviceList: ['Dine-in and takeaway', 'Outdoor seating', 'Breakfast', 'Free Wi-Fi', 'Card and contactless', 'Wheelchair accessible', 'Dogs allowed'],
  },
  contact: {
    title: 'Write to us', text: 'The easiest way to reach us is on Instagram.', message: 'Message on Instagram', follow: 'Follow', phone: 'Phone', whatsapp: 'WhatsApp', email: 'Email',
    name: 'Your name', yourEmail: 'Your email', body: 'Your message', send: 'Send', sending: 'Sending', off: 'This form is not connected to a mailbox yet. Please write to us on Instagram in the meantime.',
    sent: 'Message sent. Thank you, see you soon.', failed: 'The message was not sent. Try again, or write to us on Instagram.', limited: 'Too many messages sent. Try again in a few minutes.', invalid: 'Please check the highlighted fields.',
    errors: { name: 'Enter your name (at least 2 characters).', email: 'Enter a valid email, for example name@example.com.', message: 'Write at least 10 characters.' },
    privacy: 'Your details are only used to reply to you.',
  },
  footer: { hours: 'Opening hours', week: 'Monday to Friday', weekend: 'Saturday and Sunday', rights: 'All rights reserved.' },
  notFound: { title: 'This page is not on the menu', text: 'The address has changed or does not exist.', back: 'Back to home' },
  error: { title: 'Something went wrong', text: 'The page could not be displayed.', retry: 'Try again' },
}

const ar: Dict = {
  demo: 'عرض تجريبي غير رسمي: مقترح لموقع إلكتروني، لا صلة له بمقهى LIV Coffee Shop.',
  meta: {
    home: { title: 'LIV Coffee Shop، قهوة مختصة قرب الباستيل في باريس', desc: 'قهوة مختصة وماتشا ومشروبات خاصة في 44 شارع هنري الرابع، باريس. القائمة مع الأسعار ومواعيد العمل والاتجاهات.' },
    menu: { title: 'القائمة', desc: 'قائمة LIV Coffee Shop الكاملة: قهوة وماتشا ومشروبات خاصة وحلويات مع الأسعار.' },
    about: { title: 'قصتنا', desc: 'LIV، من أجل بهجة الحياة: المكان والأكواب وروح المقهى في شارع هنري الرابع.' },
    gallery: { title: 'الصور', desc: 'LIV Coffee Shop بالصور: القاعة والأكواب والماتشا وجائزة Golden Cup 2027.' },
    visit: { title: 'زورونا', desc: 'العنوان ومواعيد العمل والاتجاهات والتواصل مع LIV Coffee Shop في باريس.' },
  },
  nav: { home: 'الرئيسية', menu: 'القائمة', about: 'قصتنا', gallery: 'الصور', visit: 'زورونا', open: 'فتح القائمة', close: 'إغلاق القائمة', language: 'اللغة', skip: 'انتقل إلى المحتوى', main: 'التنقل الرئيسي' },
  hero: {
    title: 'بهجة الحياة في كوب.',
    text: 'قهوة مختصة ومشروبات خاصة، على بُعد خطوات من ساحة الباستيل.',
    menu: 'تصفّح القائمة', story: 'اكتشف قصتنا', map: 'موقعنا', pick: 'اختر مشروبًا', cup: 'رسم توضيحي لكوب: {name}',
  },
  story: {
    title: 'LIV، من أجل بهجة الحياة',
    lead: 'نُطعم الناس قبل أن نُطعم صفحات التواصل. هكذا يعرّف LIV نفسه، وهذا ما تشعر به عند الدخول.',
    room: 'ارفع نظرك: السقف الأبيض مغطى بزخارف جصية على شكل ورود. ومن حولك أعمدة من الحجر الخام وستائر شفافة طويلة وكاونتر منحنٍ مضاء من الأسفل ومقاعد خشبية حول طاولات للمشاركة.',
    cups: 'القهوة هنا مختصة: إسبريسو ومقطّرة وV60. أما اللاتيه الخاص فتعرفه من لونه: أخضر الماتشا وبنفسجي الأوبي والأصفر الذهبي والأزرق. يُقدَّم في أكواب نُقش عليها «liV» على صينية خشبية.',
    more: 'اكتشف المكان',
    facts: [['Golden Cup 2027', 'شاهد اللوحة على حسابنا في إنستغرام.'], ['واي فاي مجاني', 'يمكنك العمل هنا على حاسوبك.'], ['نرحّب بالكلاب', 'في الداخل وعلى التراس.'], ['دخول بلا درجات', 'المدخل والمقاعد مناسبة للكراسي المتحركة.']],
    practical: 'معلومات مفيدة',
    originTitle: 'حيث تلتقي القهوة بالروح',
    origin: 'افتُتح LIV في شارع هنري الرابع في مايو 2025 ليكون مكانًا للتوقف واللقاء واستعادة الصلة بالذات وبالآخرين.',
    crane: 'شعاره طائر الكركي المهاجر، رمز العبور والحرية والبحث. وقد صمّم Studio Impulso هوية المقهى.',
  },
  special: { title: 'لوحة الألوان', text: 'لكل مشروب خاص لونه. المس أحدها لتراه عن قرب.', all: 'كل المشروبات الخاصة' },
  menu: {
    title: 'القائمة', text: '{n} مشروبًا وحلوى بالأسعار التي ينشرها المقهى.', popular: 'الأكثر طلبًا', popularText: 'الأصناف التي يصفها Google بأنها رائجة لدى LIV.',
    full: 'عرض القائمة كاملة', search: 'ابحث في القائمة', none: 'لا توجد نتائج لـ «{q}».', clear: 'مسح البحث', gf: 'خالٍ من الغلوتين', vegan: 'نباتي', popularTag: 'رائج', ask: 'السعر في المقهى', filter: 'الخالي من الغلوتين فقط', cats: 'الفئات',
    note: 'الأسعار مأخوذة من صفحة LIV على Google بتاريخ 17 ديسمبر 2026. القائمة المعروضة في المقهى هي المعتمدة. في حال وجود حساسية، يُرجى سؤال الفريق.',
    categories: { hot: 'كلاسيكيات ساخنة', cold: 'كلاسيكيات باردة', tea: 'الشاي', signatureHot: 'مشروبات خاصة ساخنة', signatureCold: 'مشروبات خاصة باردة', pastry: 'الحلويات', takeaway: 'للمنزل: قهوة وماتشا' },
  },
  gallery: {
    title: 'LIV بالصور', text: 'الصور الحقيقية من حساب المقهى الرسمي على إنستغرام.', all: 'عرض الصور', load: 'عرض صور إنستغرام', consent: 'عند عرضها يُحمَّل محتوى من إنستغرام الذي قد يستخدم ملفات تعريف الارتباط.', onInstagram: 'فتح في إنستغرام', onMaps: 'كل الصور على خرائط Google', illustration: 'رسم توضيحي', drawn: 'المكان مرسومًا', drawnText: 'رسوم مستوحاة من القاعة إلى أن يضيف المقهى صوره.', google: 'صور خرائط Google', loadGoogle: 'عرض صور Google', photoBy: 'تصوير:', error: 'تعذّر تحميل الصور.', close: 'إغلاق', prev: 'الصورة السابقة', next: 'الصورة التالية', enlarge: 'تكبير', own: 'صور المقهى',
    posts: { storefront: 'الواجهة في شارع هنري الرابع', cupping: 'جلسة تذوّق على الكاونتر', croissants: 'كرواسون طازج من الفرن', window: 'المقعد بجانب النافذة', reading: 'قهوة وكتاب', goldencup: 'لوحة Golden Cup 2027' },
    photos: { 'photo-01': 'أصدقاء حول كوب لاتيه', 'photo-02': 'استراحة بجانب النافذة', 'photo-03': 'قهوة مفلترة تُقدَّم على صينية', 'photo-04': 'لاتيه ماتشا وكيك ماتشا', 'photo-05': 'لافتة المقهى على الرصيف', 'photo-06': 'تحضير لاتيه مثلّج', 'photo-07': 'لوحة Golden Cup 2027', 'photo-08': 'تسلّم جائزة Golden Cup 2027', emblem: 'شعار LIV: طائر الكركي' },
    scenes: { ceiling: 'سقف الزخارف الجصية', bar: 'الكاونتر الحجري', tray: 'ثلاثة أكواب لاتيه على صينيتها', window: 'الطاولة بجانب الستائر' },
  },
  reviews: {
    title: 'ماذا يقول الزوار', outOf: 'من 5', count: '{n} تقييمًا على Google', asOf: 'بتاريخ 17 ديسمبر 2026', live: 'التقييمات مقدّمة من Google', topics: 'كلمات تتكرر في التقييمات', mentions: 'ذُكرت {n} مرة', all: 'كل التقييمات على Google', write: 'أضف تقييمًا', loading: 'جارٍ تحميل التقييمات', error: 'التقييمات المباشرة غير متاحة حاليًا.', more: 'اقرأ المزيد', less: 'عرض أقل', stars: '{n} من 5 نجوم',
    words: { matcha: 'الماتشا', staff: 'استقبال ودود', pastries: 'الحلويات', owner: 'صاحب مقهى لطيف', coffee: 'قهوة مختصة', pistachio: 'لاتيه الفستق', laptop: 'مناسب للعمل على الحاسوب', decor: 'ديكور بسيط' },
  },
  visit: {
    title: 'زورونا', near: 'على بُعد خطوات من ساحة الباستيل', address: 'العنوان', coords: 'إحداثيات GPS', copy: 'نسخ', copied: 'تم النسخ', directions: 'الاتجاهات', maps: 'فتح في خرائط Google', mapLoad: 'عرض الخريطة', mapConsent: 'الخريطة مقدّمة من Google التي قد تستخدم ملفات تعريف الارتباط.', mapTitle: 'موقع LIV Coffee Shop على خرائط Google',
    hours: 'مواعيد العمل', open: 'مفتوح، يغلق الساعة {t}', closed: 'مغلق، يفتح {d} الساعة {t}', today: 'اليوم', tomorrow: 'غدًا', hoursNote: 'قد تختلف المواعيد في العطل الرسمية.', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    services: 'في المقهى', serviceList: ['في المكان أو للأخذ معك', 'جلسة خارجية', 'فطور', 'واي فاي مجاني', 'بطاقة بنكية ودفع لاتلامسي', 'مناسب للكراسي المتحركة', 'يُسمح بالكلاب'],
  },
  contact: {
    title: 'راسلونا', text: 'أسهل طريقة للتواصل معنا هي إنستغرام.', message: 'راسلنا على إنستغرام', follow: 'تابعنا', phone: 'الهاتف', whatsapp: 'واتساب', email: 'البريد الإلكتروني',
    name: 'الاسم', yourEmail: 'بريدك الإلكتروني', body: 'رسالتك', send: 'إرسال', sending: 'جارٍ الإرسال', off: 'لم يُربط هذا النموذج ببريد إلكتروني بعد. يُرجى مراسلتنا على إنستغرام حاليًا.',
    sent: 'تم إرسال الرسالة. شكرًا لك، إلى اللقاء.', failed: 'لم تُرسل الرسالة. حاول مجددًا أو راسلنا على إنستغرام.', limited: 'أُرسلت رسائل كثيرة. حاول بعد بضع دقائق.', invalid: 'يُرجى مراجعة الحقول المحددة.',
    errors: { name: 'أدخل اسمك (حرفان على الأقل).', email: 'أدخل بريدًا صحيحًا، مثل name@example.com.', message: 'اكتب 10 أحرف على الأقل.' },
    privacy: 'تُستخدم بياناتك للرد عليك فقط.',
  },
  footer: { hours: 'مواعيد العمل', week: 'الاثنين إلى الجمعة', weekend: 'السبت والأحد', rights: 'جميع الحقوق محفوظة.' },
  notFound: { title: 'هذه الصفحة ليست في القائمة', text: 'العنوان تغيّر أو غير موجود.', back: 'العودة إلى الرئيسية' },
  error: { title: 'حدث خطأ ما', text: 'تعذّر عرض الصفحة.', retry: 'حاول مجددًا' },
}

const dicts: Record<Locale, Dict> = { fr, en, ar }
export const getDict = (l: Locale) => dicts[l]
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''))
