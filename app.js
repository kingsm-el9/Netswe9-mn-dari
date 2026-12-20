let lang = localStorage.getItem('lang') || 'ar';
const T = {
ar:{welcome:'مرحبا بيك في دارك - Ntswe9 Mn Dari',enter:'ادخل للدار',order:'📱 أطلب عبر واتساب',details:'شوف التفاصيل 3D',nodemand:'الثمن عند الطلب'},
fr:{welcome:'Bienvenue chez Ntswe9 Mn Dari',enter:'Entrez dans la maison',order:'📱 Commander WhatsApp',details:'Voir en 3D',nodemand:'Prix sur demande'},
en:{welcome:'Welcome to Ntswe9 Mn Dari',enter:'Enter the house',order:'📱 Order on WhatsApp',details:'View in 3D',nodemand:'Price on request'}};
let PRODUCTS = [
{id:'salon-01',room:'salon',emoji:'🛋️📺',cls:'v-salon',name:{ar:'صالون مغربي عصري',fr:'Salon Marocain Moderne',en:'Modern Moroccan Salon'},price:0,spec:{ar:'صوفا + تلفاز 65 + طابلة ضياف',fr:'Canapé + TV 65 + table',en:'Sofa + TV 65 + table'}},
{id:'sejour-01',room:'sejour',emoji:'🪑',cls:'v-sejour',name:{ar:'أثاث الجلوس عصري',fr:'Mobilier Séjour',en:'Seating Furniture'},price:0,spec:{ar:'صوفا + كرسي Bouclé',fr:'Canapé + fauteuil',en:'Sofa + chair'}},
{id:'pantalon-01',room:'chambre',emoji:'👖',cls:'v-chambre',name:{ar:'سروال كارو',fr:'Pantalon Plaid',en:'Plaid Trouser'},price:0,spec:{ar:'S / M / L / XL',fr:'S / M / L / XL',en:'S / M / L / XL'}},
{id:'mario-01',room:'chambre',emoji:'👗🧥🩲',cls:'v-chambre',name:{ar:'الماريو - 3 بيبان',fr:'Armoire - 3 Portes',en:'Wardrobe - 3 Doors'},price:0,spec:{ar:'باب 1 داخلية / 2 قطنية / 3 شتاء',fr:'Porte 1 sous-vêtements / 2 coton / 3 hiver',en:'Door 1 underwear / 2 cotton / 3 winter'}},
{id:'lit-01',room:'chambre',emoji:'🛏️',cls:'v-chambre',name:{ar:'أثاث بيت نعاس',fr:'Meuble Chambre',en:'Bedroom Furniture'},price:0,spec:{ar:'ناموسية + ماريو',fr:'Lit + armoire',en:'Bed + wardrobe'}},
{id:'cuisine-01',room:'cuisine',emoji:'🍳',cls:'v-cuisine',name:{ar:'أدوات المطبخ',fr:'Ustensiles Cuisine',en:'Kitchen Tools'},price:0,spec:{ar:'طاجين + مقلة + طناجر',fr:'Tajine + poêle + cocottes',en:'Tajine + pan + pots'}},
{id:'soiree-01',room:'soiree',emoji:'💃🕺',cls:'v-soiree',name:{ar:'ملابس سهرات للأزواج',fr:'Tenues Soirée Couples',en:'Couple Evening Outfits'},price:0
