// Central place for brewery facts. Most of this was pulled directly from
// crabtreebrewing.com (beer-menu, our-story, contact pages) on 2026-08-10.
// A few fields are third-party-sourced best guesses — search "UNVERIFIED" to
// find every one and confirm before this goes live.

export const site = {
  name: "Crabtree Brewing Company",
  shortName: "Crabtree",
  tagline: "Greeley's Finest Beer Experience",
  established: 2006,
  description:
    "Established in 2006, Crabtree Brewing Company is proud to be Greeley's original production brewery. We're dedicated to quality beer, genuine community, and creating a taphouse environment where everyone feels at home. With more than 20 beers on tap, there's something here for every palate.",
  phone: "(970) 356-0516",
  phoneHref: "tel:+19703560516",
  shopUrl: "https://crabtree-brewing-company.square.site",
  // UNVERIFIED — third-party sourced (SignalHire), not pulled directly from
  // the site. Confirm the real inbox before publishing.
  email: "info@crabtreebrewing.com",
  address: {
    line1: "2961 29th St",
    city: "Greeley",
    state: "CO",
    zip: "80631",
    mapsHref: "https://maps.google.com/?q=2961+29th+St,+Greeley,+CO+80631",
  },
  social: {
    // UNVERIFIED handles — confirm these are still the live accounts.
    instagram: "https://instagram.com/crabtreebrewing",
    facebook: "https://facebook.com/crabtreebrewingco",
    untappd: "https://untappd.com/crabtreebrewing",
  },
  // 0 = Sunday ... 6 = Saturday, 24h time. Pulled from the current
  // crabtreebrewing.com homepage copy.
  hours: [
    { day: "Sunday", open: 12, close: 20 },
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: 14, close: 21 },
    { day: "Wednesday", open: 14, close: 21 },
    { day: "Thursday", open: 14, close: 21 },
    { day: "Friday", open: 12, close: 22 },
    { day: "Saturday", open: 12, close: 22 },
  ],
} as const;

export type Beer = {
  slug: string;
  name: string;
  style: string;
  category: string;
  abv: string;
  description: string;
  featured?: boolean;
  soldOut?: boolean;
  nowPouring?: boolean;
};

// Beer descriptions use the listed styles, ingredients, and brewery-provided facts.
// Confirm additional tasting notes with the brewing team before adding them.
export const beers: Beer[] = [
  {
    slug: "out-of-the-blue",
    name: "Out of the Blue",
    style: "Blueberry Wheat",
    category: "Blondes, Pilsners & Wheats",
    abv: "5%",
    description: "Blueberry brings a fruity twist to this wheat beer. Pull up a chair and enjoy a berry-filled pint with good company.",
  },
  {
    slug: "holiday-ale",
    name: "Holiday Ale",
    style: "Cranberry & Blood Orange Holiday Ale",
    category: "Seasonal Ales",
    abv: "6.2%",
    description: "Celebrate the season with cranberry and blood orange in a festive holiday ale. A little holiday cheer to share with friends at the taproom.",
  },
  {
    slug: "no-coast-no-problem",
    name: "No Coast, No Problem IPA",
    style: "West Coast IPA",
    category: "Pale Ales",
    abv: "8%",
    description: "Back on tap for IPA fans. Who needs a coast?",
  },
  {
    slug: "harborside-ale",
    name: "Harborside Ale",
    style: "Blonde Ale",
    category: "Blondes, Pilsners & Wheats",
    abv: "5%",
    description: "Crisp, crushable, and ready for good company. Brewed exclusively for our friends at On The Hook, this blonde ale keeps things easy from the first sip.",
  },
  {
    slug: "dearfield",
    name: "Dearfield Ale",
    style: "Strawberry Blonde Ale",
    category: "Blondes, Pilsners & Wheats",
    abv: "5.0%",
    description: "Real strawberries bring a bright, fruity twist to this easygoing blonde. A taproom favorite for when you're after something refreshing with a little berry character.",
    featured: true,
  },
  {
    slug: "strawberry-rhubarb",
    name: "Strawberry Rhubarb",
    style: "Fruit Sour Beer",
    category: "Sour Ales",
    abv: "5.8%",
    description: "Strawberry meets rhubarb in a lively, tart pour that keeps you coming back for another sip. A fruity taproom favorite with plenty of personality.",
    featured: true,
  },
  {
    slug: "chela-vida",
    name: "Chela Vida",
    style: "Mexican Lager",
    category: "Blondes, Pilsners & Wheats",
    abv: "5.4%",
    description: "Crisp, clean, and made for kicking back. This Mexican-style lager is an easy pick for patio afternoons, catching up with friends, or settling into your favorite seat.",
    featured: true,
  },
  {
    slug: "cherry-lemon-sour",
    name: "Cherry Lemon Sour",
    style: "Fruit Sour Beer",
    category: "Sour Ales",
    abv: "5.32%",
    description: "Cherry and lemon bring a bright, tangy twist to your glass. A fruit-filled sour for anyone who likes a little zing in their pint.",
  },
  {
    slug: "beerly-pilsner",
    name: "Beerley Pilsner",
    style: "Czech Style Pilsner",
    category: "Blondes, Pilsners & Wheats",
    abv: "4.6%",
    description: "A classic Czech-style pilsner for the simple pleasure of a well-made pint. Perfect choice when you're in the mood for something traditional and refreshing.",
  },
  {
    slug: "sunshine-rainbows",
    name: "Sunshine & Rainbows",
    style: "Blueberry & Raspberry Blonde Ale",
    category: "Blondes, Pilsners & Wheats",
    abv: "4.8%",
    description: "Blueberry and raspberry give this blonde ale a cheerful berry twist. A little fruit, a little sunshine, and a good excuse to stay awhile.",
  },
  {
    slug: "cherry-blossom",
    name: "Cherry Blossom",
    style: "Cherry & Vanilla Blonde Ale",
    category: "Blondes, Pilsners & Wheats",
    abv: "6.4%",
    description: "Cherry and vanilla come together in a blonde ale with a playful, dessert-inspired twist. A tempting pick when you're craving a little something different.",
  },
  {
    slug: "serenity",
    name: "Serenity",
    style: "Seasonal Amber Ale",
    category: "Ambers & Reds",
    abv: "6.7%",
    description: "Settle in with a seasonal amber built for unhurried sipping. A welcoming change of pace when you're ready to explore the amber side of the tap list.",
  },
  {
    slug: "razz-aaa",
    name: "Razz-AAA",
    style: "Raspberry & Vanilla Amber Ale",
    category: "Ambers & Reds",
    abv: "6.7%",
    description: "Serenity gets a berry-filled makeover with raspberries and vanilla. The familiar amber base takes a playful turn for a pint with a little extra personality.",
  },
  {
    slug: "chunkin-pumpkin",
    name: "Chunkin' Pumpkin",
    style: "Seasonal Pumpkin Ale",
    category: "Seasonal Ales",
    abv: "6.7%",
    description:
      "Fall in a glass, brewed with real pumpkin in the mash and a mix of spices. Our annual autumn release brings a little sweater-weather spirit to the taproom.",
  },
  {
    slug: "rocky-mountain-red",
    name: "Rocky Mountain Red",
    style: "Irish Red",
    category: "Ambers & Reds",
    abv: "5.0%",
    description: "An Irish-style red with an easygoing spirit. Pull up a chair and make it your companion for a relaxed round with friends.",
  },
  {
    slug: "cali-steam",
    name: "Strike It Rich",
    style: "Steam Beer",
    category: "Ambers & Reds",
    abv: "5.0%",
    description: "Discover a California classic with this steam-style beer. A change of pace from your usual pint and a chance to strike a little gold on the tap list.",
  },
  {
    slug: "oatmeal-stout",
    name: "Oatmeal Stout",
    style: "Oatmeal Stout",
    category: "Stouts & Porters",
    abv: "7.0%",
    description: "Full-bodied and ready for slow sipping. This oatmeal stout is a satisfying pick when you're in the mood for a richer, more substantial pint.",
  },
  {
    slug: "headless-horseman",
    name: "Headless Horseman",
    style: "Pumpkin Ale / Stout Blend",
    category: "Stouts & Porters",
    abv: "6.8%",
    description: "Two taproom favorites, one seasonal pour. Equal parts Chunkin' Pumpkin and Oatmeal Stout bring pumpkin, spice, and full-bodied stout character together in your glass.",
  },
  {
    slug: "velvet-nitro",
    name: "Velvet Nitro",
    style: "Nitro Stout",
    category: "Stouts & Porters",
    abv: "4.5%",
    description: "Silky, smooth, and worth the wait. A nitro pour gives this stout its velvety feel—allow a little extra time, then settle in and enjoy.",
  },
  {
    slug: "blank-slate",
    name: "Blank Slate",
    style: "Hard Seltzer",
    category: "Hard Seltzers",
    abv: "5.0%",
    description: "Your glass, your flavor adventure. Choose from over 12 syrup flavors and make this hard seltzer your own—keep it familiar or try a new combination.",
  },
  {
    slug: "hop-water",
    name: "Hop Water",
    style: "Non-Alcoholic",
    category: "Non-Alcoholic",
    abv: "0%",
    description:
      "Keep it bright and bubbly with Mosaic hops and butterfly pea flower, minus the alcohol. Enjoy it as it comes or choose a flavor to make it your own.",
  },
];

// Transcribed from the taproom's Zero Proof Sips menu.
export const mocktailMenu = {
  title: "Zero Proof Sips",
  price: "$6",
  drinks: [
    { name: "Mile High Purple Haze", description: "Blackberry & lime with our purple hop water." },
    { name: "Blue Crab Spritz", description: "Blue raspberry, pineapple & soda water." },
    { name: "Rocky Mountain Melon", description: "Watermelon, lime & ginger beer." },
    { name: "High Plains Sunset", description: "Dragonfruit, lemon & citrus soda." },
    { name: "970 Limeade", description: "Cherry, lime & citrus soda." },
    { name: "Dearfield Strawberry Lemonade", description: "Strawberry & lemonade." },
    { name: "Lavender Lemonade", description: "Blackberry, lavender & lemonade." },
    { name: "Berry on the Plains", description: "Strawberry, raspberry & blackberry with ginger beer." },
    { name: "Colorado Peach Fizz", description: "Coconut, peach, orange & citrus soda." },
  ],
} as const;

export const beerCategoryOrder = [
  "Blondes, Pilsners & Wheats",
  "Pale Ales",
  "Sour Ales",
  "Ambers & Reds",
  "Seasonal Ales",
  "Stouts & Porters",
  "Hard Seltzers",
  "Non-Alcoholic",
];

export type BrewEvent = {
  slug: string;
  title: string;
  date: string;
  time: string;
  description: string;
} & (
  | { recurring: true; startsOn?: never }
  // One-off events need a Greeley calendar date for the homepage week filter.
  | { recurring?: false; startsOn: `${number}-${number}-${number}` }
);

export const holidayReleaseParty = {
  slug: "holiday-ale-release-party",
  title: "Holiday Ale Release & Sweater Party",
  date: "Wednesday, December 23",
  startsOn: "2026-12-23",
  time: "All day",
  description:
    "Join us at the taproom for the Holiday Ale release. Wear any sweater—cozy, classy, festive, or ugly—for buy-one-get-one pints. Limit one offer per customer.",
} as const satisfies BrewEvent;

export const events: BrewEvent[] = [
  {
    slug: "trivia-night",
    title: "Trivia",
    date: "Every Wednesday",
    time: "7:00 PM",
    description:
      "Trivia every Wednesday at 7:00 PM. It's free to play, and you can win prizes from the brewery!",
    recurring: true,
  },
];
