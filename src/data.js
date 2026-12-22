// Tout le contenu du site est ici : modifiez les textes, horaires et avis à cet endroit.
export const SITE_NAME = "Au Cornet Fleury";
export const PHONE_DISPLAY = "06 75 42 62 95";
export const PHONE_HREF = "tel:+33675426295";
export const ADDRESS = {
  street: "7 route nationale",
  postalCode: "62760",
  city: "Halloy",
  full: "7 route nationale, 62760 Halloy",
  near: "À proximité de Doullens",
};
export const MAPS_URL = "https://www.google.com/maps/place//data=!4m2!3m1!1s0x47dd6ff94acd2ff9:0xed9a231c2b0617b7";

export const NAV_LINKS = [
  { label: "La carte", to: "/#la-carte" },
  { label: "Avis", to: "/#avis" },
  { label: "Services", to: "/#services" },
  { label: "Infos pratiques", to: "/#infos-pratiques" },
];

export const MARQUEE_ITEMS = [
  "Frites croustillantes",
  "Sandwichs bien garnis",
  "Portions généreuses",
  "Accueil chaleureux",
  "Sur place ou à emporter",
];

export const REVIEWS = [
  {
    author: "Justine Mokrani",
    text: "Excellente friterie ! Nous passons toujours un excellent moment. Les portions sont généreuses, la nourriture est délicieuse et tout est parfaitement préparé. Accueil chaleureux, équipe sympathique et service impeccable et rapide. On sent leur dévouement et leur passion pour leur travail. Un endroit vraiment génial que je recommande vivement ! Nous reviendrons sans hésiter. 😍🍟",
  },
  {
    author: "Mathilde Deleforge",
    text: "Excellent ! Je le recommande vivement si vous êtes dans le coin. Les portions sont généreuses, c'est délicieux et le service est impeccable ! Une dame chaleureuse et accueillante qui fait son travail avec cœur.",
  },
  {
    author: "Loloktar",
    text: "Franchement, l'ambiance est super, le patron est aux petits soins, les frites sont parfaitement croustillantes et les sandwichs sont bien garnis.",
  },
];

export const SERVICES = [
  { key: "fast-food", title: "Restauration rapide", text: "Une cuisine simple, faite pour se régaler." },
  { key: "dine-in", title: "Repas sur place", text: "Installez-vous et profitez, en famille ou entre amis." },
  { key: "takeaway", title: "Vente à emporter", text: "Appelez, passez nous voir, repartez avec le sourire." },
  { key: "hours", title: "Midi et soir", text: "Deux services par jour, tous les jours." },
  { key: "parking", title: "Parking", text: "Garez-vous facilement devant l'établissement." },
  { key: "accessible", title: "Accès PMR", text: "Un lieu accessible aux personnes à mobilité réduite." },
  { key: "family", title: "Accueil familial et convivial", text: "Ici, tout le monde est bienvenu." },
];

export const FAQ_ITEMS = [
  { question: "Quels sont vos horaires ?", answer: "Nous sommes ouverts tous les jours, de 12 h à 14 h et de 18 h 30 à 21 h. Le vendredi, le samedi et le dimanche, le service du soir se prolonge jusqu'à 21 h 30." },
  { question: "Peut-on manger sur place ?", answer: "Oui. Vous pouvez manger sur place ou emporter votre commande." },
  { question: "Comment commander ?", answer: "Appelez-nous au 06 75 42 62 95. Nous vous répondons avec plaisir." },
  { question: "Y a-t-il un parking ?", answer: "Oui, un parking est disponible." },
  { question: "Le lieu est-il accessible aux personnes à mobilité réduite ?", answer: "Oui, l'accès est prévu pour les personnes à mobilité réduite." },
  { question: "Où êtes-vous situés ?", answer: "Au 7 route nationale, 62760 Halloy, à proximité de Doullens." },
];

// dayIndex suit Date.getDay() : 0 = dimanche.
export const HOURS = [
  { day: "Lundi", dayIndex: 1, lunch: "12:00 à 14:00", evening: "18:30 à 20:30" },
  { day: "Mardi", dayIndex: 2, lunch: "12:00 à 14:00", evening: "18:30 à 20:30" },
  { day: "Mercredi", dayIndex: 3, lunch: "12:00 à 14:00", evening: "18:30 à 20:30" },
  { day: "Jeudi", dayIndex: 4, lunch: "12:00 à 14:00", evening: "18:30 à 20:30" },
  { day: "Vendredi", dayIndex: 5, lunch: "12:00 à 14:00", evening: "18:30 à 21:00" },
  { day: "Samedi", dayIndex: 6, lunch: "12:00 à 14:00", evening: "18:30 à 21:00" },
  { day: "Dimanche", dayIndex: 0, lunch: "12:00 à 14:00", evening: "18:30 à 21:00" },
];
export const HOURS_SUMMARY = [
  "Lundi au jeudi : 12:00 à 14:00 et 18:30 à 20:30",
  "Vendredi au dimanche : 12:00 à 14:00 et 18:30 à 21:00",
];
