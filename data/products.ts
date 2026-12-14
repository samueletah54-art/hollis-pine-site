// Product catalog. Everything the storefront shows comes from this file.
// To move to Shopify/Stripe Products later, keep the `Product` shape and replace the export
// with a fetch (see lib/catalog.ts, the only place that imports this array).

export type Category = "live" | "artificial" | "commercial" | "addon";
export type Room = "living room" | "entryway" | "small space" | "lobby" | "kitchen" | "porch";
export type Origin = "Oregon" | "North Carolina";

export type Size = {
  id: string;
  label: string;
  /** USD. null means quote only. */
  price: number | null;
  /** feet, used for filtering */
  heightMin?: number;
  heightMax?: number;
  /** plain-language dimensions shown on the product page */
  dims?: string;
};

export type Facts = {
  /** how long it holds needles, in plain words */
  needleRetention: string;
  /** how long it lasts in a heated room, with care */
  indoors?: string;
  fragrance: string;
  branchStrength: string;
  shape: string;
  bestFor: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** species for live trees; build style for artificial; null for add-ons */
  species: string | null;
  tagline: string;
  description: string;
  sizes: Size[];
  option?: { name: string; values: { id: string; label: string }[] };
  facts?: Facts;
  images: { src: string; alt: string }[];
  badges: string[];
  shipsFrom: Origin;
  stock: "in" | "low" | "quote";
  flocked?: boolean;
  prelit?: boolean;
  /** 0 none, 1 mild, 2 good, 3 strong */
  fragrance: 0 | 1 | 2 | 3;
  petFriendlier?: boolean;
  rooms: Room[];
  inTheBox: string[];
  care?: string[];
  featured?: boolean;
  /** a handwritten aside shown on the tile and product page. Needs client sign-off, see CLIENT-TO-CONFIRM.md */
  note?: string;
  /** 16:9 close-up of the needles, shown as a band on the product page */
  needlesImage?: { src: string; alt: string };
  /** for add-ons: which extras pair with which kind of tree */
  addonKind?: "stand" | "skirt" | "wreath" | "garland" | "ornaments" | "bags" | "care" | "bulbs" | "decor";
};

const LIVE_BOX = [
  "One freshly cut tree, trunk re-cut at our farm the week it ships",
  "Netted and wrapped in breathable paper, then boxed",
  "A printed care card with your water schedule",
  "A tag with the field and date it was cut",
];

const LIVE_CARE = [
  "Unwrap right away and saw off a half inch from the base. Do this even if we already did. It reopens the pores.",
  "Stand it in water within 4 hours. A fresh cut tree drinks a quart or more in the first day.",
  "Check the water twice a day for the first week. Never let it drop below the cut.",
  "Keep it three feet from heaters, fireplaces and vents.",
];

const ART_BOX = [
  "Tree in 3 or 4 sections, hinged branches, color-coded",
  "Steel stand, assembled",
  "Spare fuses and 3 spare bulbs on pre-lit models",
  "Fluffing guide and a storage-box recommendation",
];

const base: Product[] = [
  // ───────────── LIVE-CUT ─────────────
  {
    slug: "fraser-fir",
    name: "Fraser Fir",
    category: "live",
    species: "Fraser fir",
    tagline: "The one most people picture. Stiff, tidy, holds a lot of ornaments.",
    description:
      "Grown on a north-facing slope in the Blue Ridge, where the cold slows the growth and tightens the branching. Needles are soft, dark green with silver undersides, and they stay on the branch for five weeks if you keep it watered. Branches turn slightly upward, so heavy glass ornaments hang without sliding off.",
    sizes: [
      { id: "5-6", label: "5–6 ft", price: 89, heightMin: 5, heightMax: 6, dims: "About 34 in wide at the base" },
      { id: "6-7", label: "6–7 ft", price: 119, heightMin: 6, heightMax: 7, dims: "About 40 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 159, heightMin: 7, heightMax: 8, dims: "About 46 in wide at the base" },
      { id: "8-9", label: "8–9 ft", price: 219, heightMin: 8, heightMax: 9, dims: "About 52 in wide at the base" },
    ],
    facts: { needleRetention: "Excellent, 5+ weeks", fragrance: "Medium, clean and sweet", branchStrength: "Very strong", shape: "Dense pyramid", bestFor: "Heavy ornaments, tall ceilings" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 2,
    petFriendlier: true,
    rooms: ["living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
    featured: true,
  },
  {
    slug: "balsam-fir",
    name: "Balsam Fir",
    category: "live",
    species: "Balsam fir",
    tagline: "Narrow and sweet-smelling, the tree your grandmother's house smelled like.",
    description:
      "Balsam is the strongest-smelling of the classic firs. The crown is slim and a little irregular, which looks natural in a room with a real fireplace and a few uneven shelves. Needles are short, flat, and glossy; it wants water daily and rewards you with scent through New Year.",
    sizes: [
      { id: "5-6", label: "5–6 ft", price: 79, heightMin: 5, heightMax: 6, dims: "About 30 in wide at the base" },
      { id: "6-7", label: "6–7 ft", price: 104, heightMin: 6, heightMax: 7, dims: "About 36 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 139, heightMin: 7, heightMax: 8, dims: "About 42 in wide at the base" },
    ],
    facts: { needleRetention: "Good, 4 weeks", fragrance: "Strong, resinous and sweet", branchStrength: "Medium", shape: "Narrow spire", bestFor: "Fragrance, smaller living rooms" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut", "Best scent"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 3,
    petFriendlier: true,
    rooms: ["living room", "entryway"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
    featured: true,
  },
  {
    slug: "noble-fir",
    name: "Noble Fir",
    category: "live",
    species: "Noble fir",
    tagline: "Stiff shelves of branches, blue-green needles, and it will outlast your January resolutions.",
    description:
      "Noble fir grows tall and layered in the Cascade foothills, with space between branches so ornaments show. The needles curve upward and hold on well past Christmas. This is the tree florists use for wreaths because the cut boughs stay fresh for weeks.",
    sizes: [
      { id: "6-7", label: "6–7 ft", price: 129, heightMin: 6, heightMax: 7, dims: "About 40 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 169, heightMin: 7, heightMax: 8, dims: "About 46 in wide at the base" },
      { id: "8-9", label: "8–9 ft", price: 229, heightMin: 8, heightMax: 9, dims: "About 52 in wide at the base" },
    ],
    facts: { needleRetention: "Excellent, 6 weeks", fragrance: "Mild, woodsy", branchStrength: "Very strong", shape: "Open, layered", bestFor: "Showing off ornaments, long seasons" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "Oregon",
    stock: "in",
    fragrance: 1,
    petFriendlier: true,
    rooms: ["living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
    featured: true,
  },
  {
    slug: "douglas-fir",
    name: "Douglas Fir",
    category: "live",
    species: "Douglas fir",
    tagline: "Soft, full, and the easiest on the wallet. A good first real tree.",
    description:
      "Douglas fir has the softest needles of anything we grow, which is why kids prefer it. The crown is fluffy and full, with a citrusy scent when you crush a needle. Branches are thinner than Fraser, so go with lighter ornaments or ribbon.",
    sizes: [
      { id: "5-6", label: "5–6 ft", price: 69, heightMin: 5, heightMax: 6, dims: "About 34 in wide at the base" },
      { id: "6-7", label: "6–7 ft", price: 89, heightMin: 6, heightMax: 7, dims: "About 40 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 119, heightMin: 7, heightMax: 8, dims: "About 46 in wide at the base" },
    ],
    facts: { needleRetention: "Fair, 3 weeks. Water daily", fragrance: "Medium, citrus", branchStrength: "Light to medium", shape: "Full, soft", bestFor: "First-time buyers, kids, budgets" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut", "Best value"],
    shipsFrom: "Oregon",
    stock: "in",
    fragrance: 2,
    petFriendlier: true,
    rooms: ["living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "nordmann-fir",
    name: "Nordmann Fir",
    category: "live",
    species: "Nordmann fir",
    tagline: "The European favorite. Glossy, nearly no scent, almost never drops needles.",
    description:
      "Nordmann is the tree to buy if someone in the house has allergies or a sensitive nose. Needles are dark and shiny, and it holds onto them even after you've moved the tree twice. Branches are widely spaced, so strings of lights show clearly.",
    sizes: [
      { id: "6-7", label: "6–7 ft", price: 139, heightMin: 6, heightMax: 7, dims: "About 42 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 179, heightMin: 7, heightMax: 8, dims: "About 48 in wide at the base" },
    ],
    facts: { needleRetention: "Outstanding, 6+ weeks", fragrance: "Very mild", branchStrength: "Strong", shape: "Broad cone", bestFor: "Low-scent homes, minimal needle mess" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut", "Low scent"],
    shipsFrom: "Oregon",
    stock: "low",
    fragrance: 1,
    petFriendlier: true,
    rooms: ["living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "canaan-fir",
    name: "Canaan Fir",
    category: "live",
    species: "Canaan fir",
    tagline: "Fraser's good looks with some of Balsam's scent, from Canaan Valley seed.",
    description:
      "Canaan fir sits between Fraser and Balsam: dense, deep green, easy to shape, with a sweet smell that fills a room without taking it over. It tolerates warm houses better than most. If Fraser is sold out, this is the one we reach for.",
    sizes: [
      { id: "6-7", label: "6–7 ft", price: 109, heightMin: 6, heightMax: 7, dims: "About 38 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 149, heightMin: 7, heightMax: 8, dims: "About 44 in wide at the base" },
    ],
    facts: { needleRetention: "Very good, 5 weeks", fragrance: "Medium-strong", branchStrength: "Strong", shape: "Dense pyramid", bestFor: "Warm houses, Fraser lovers" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 2,
    petFriendlier: true,
    rooms: ["living room", "entryway"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "grand-fir",
    name: "Grand Fir",
    category: "live",
    species: "Grand fir",
    tagline: "The strongest scent of anything on the farm. You'll smell it from the front door.",
    description:
      "Grand fir needles smell like orange rind and pine resin. The branching is thin and the shape a little shaggy, so we price it kindly. Best for people who care more about the smell than the silhouette.",
    sizes: [
      { id: "6-7", label: "6–7 ft", price: 99, heightMin: 6, heightMax: 7, dims: "About 38 in wide at the base" },
      { id: "7-8", label: "7–8 ft", price: 129, heightMin: 7, heightMax: 8, dims: "About 44 in wide at the base" },
    ],
    facts: { needleRetention: "Fair, 3–4 weeks", fragrance: "Very strong, citrus-pine", branchStrength: "Light", shape: "Shaggy, informal", bestFor: "Scent above all else" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut", "Best scent"],
    shipsFrom: "Oregon",
    stock: "in",
    fragrance: 3,
    rooms: ["living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "concolor-fir",
    name: "Concolor (White) Fir",
    category: "live",
    species: "Concolor fir",
    tagline: "Long, soft, pale-blue needles that smell faintly of tangerine.",
    description:
      "Concolor, also called white fir, has needles twice as long as a Fraser and curved like fingers. The color runs from silver-green to blue. It gets full without being heavy and is a favorite of people who find regular firs too dark.",
    sizes: [{ id: "6-7", label: "6–7 ft", price: 109, heightMin: 6, heightMax: 7, dims: "About 40 in wide at the base" }],
    facts: { needleRetention: "Good, 4 weeks", fragrance: "Mild, citrus", branchStrength: "Medium", shape: "Full, soft cone", bestFor: "Pale, airy look" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "Oregon",
    stock: "low",
    fragrance: 1,
    petFriendlier: true,
    rooms: ["living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "scotch-pine",
    name: "Scotch Pine",
    category: "live",
    species: "Scotch pine",
    tagline: "Holds its needles when everything else has quit. Good for a house you can't keep cool.",
    description:
      "Scotch pine is the toughest tree on our list. Even if the water bowl runs dry for a day, it'll hold needles that a Douglas fir would drop in a heap. The branching is thick and stiff with long, bright needles; it looks a little old-fashioned in the best way.",
    sizes: [
      { id: "5-6", label: "5–6 ft", price: 59, heightMin: 5, heightMax: 6, dims: "About 34 in wide at the base" },
      { id: "6-7", label: "6–7 ft", price: 79, heightMin: 6, heightMax: 7, dims: "About 40 in wide at the base" },
    ],
    facts: { needleRetention: "Best of any tree we ship, 6+ weeks", fragrance: "Medium, classic pine", branchStrength: "Very strong", shape: "Dense, rounded", bestFor: "Forgetful waterers, long seasons" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut", "Best value"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 2,
    rooms: ["living room", "porch"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "colorado-blue-spruce",
    name: "Colorado Blue Spruce",
    category: "live",
    species: "Blue spruce",
    tagline: "Silver-blue and sharp. Looks like a Christmas card, so wear gloves.",
    description:
      "Blue spruce has the color everyone asks about: a silvery blue that looks cold and handsome under white lights. Needles are stiff and prickly, so it's a tree for adults and tough hands. Strong branches handle heavy ornaments without complaint.",
    sizes: [
      { id: "5-6", label: "5–6 ft", price: 94, heightMin: 5, heightMax: 6, dims: "About 36 in wide at the base" },
      { id: "6-7", label: "6–7 ft", price: 124, heightMin: 6, heightMax: 7, dims: "About 42 in wide at the base" },
    ],
    facts: { needleRetention: "Good, 4 weeks", fragrance: "Mild, sharp", branchStrength: "Very strong", shape: "Tight cone", bestFor: "Color, heavy ornaments, no pets" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "Oregon",
    stock: "in",
    fragrance: 1,
    rooms: ["entryway", "living room"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
    featured: true,
  },
  {
    slug: "norway-spruce",
    name: "Norway Spruce",
    category: "live",
    species: "Norway spruce",
    tagline: "The traditional Scandinavian tree. Drops needles fast, so it's best bought late.",
    description:
      "Norway spruce is the classic European Christmas tree, graceful with drooping branches and a deep green shade. It does drop needles faster than a fir, so we recommend setting it up closer to Christmas. At this price it's also a good choice for porches and outdoor displays.",
    sizes: [{ id: "5-6", label: "5–6 ft", price: 64, heightMin: 5, heightMax: 6, dims: "About 34 in wide at the base" }],
    facts: { needleRetention: "Fair, 2–3 weeks", fragrance: "Mild, spruce", branchStrength: "Light", shape: "Graceful, drooping", bestFor: "Porches, short seasons, budgets" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut", "Best value"],
    shipsFrom: "Oregon",
    stock: "in",
    fragrance: 1,
    rooms: ["porch", "entryway"],
    inTheBox: LIVE_BOX,
    care: LIVE_CARE,
  },
  {
    slug: "tabletop-live-tree",
    name: "Tabletop Live Tree",
    category: "live",
    species: "Balsam fir (potted)",
    tagline: "Two feet of real tree in a clay pot. Plant it in the yard in April.",
    description:
      "A small potted Balsam fir, root ball intact, in a terracotta pot. Keep it indoors for no more than ten days, then set it outside in a sheltered spot and plant it after the ground thaws. Fits on a kitchen counter, a mantel, or a desk at the front of a shop.",
    sizes: [
      { id: "2ft", label: "2 ft", price: 39, heightMin: 2, heightMax: 2.5, dims: "In a 6 in pot" },
      { id: "3ft", label: "3 ft", price: 59, heightMin: 2.5, heightMax: 3, dims: "In an 8 in pot" },
    ],
    facts: { needleRetention: "Good if kept cool", fragrance: "Strong for its size", branchStrength: "Medium", shape: "Small spire", bestFor: "Counters, desks, apartments, planting later" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Plantable"],
    shipsFrom: "Oregon",
    stock: "in",
    fragrance: 2,
    petFriendlier: true,
    rooms: ["kitchen", "small space"],
    inTheBox: ["Potted tree with root ball intact", "Terracotta pot and saucer", "Planting and outdoor-transition guide"],
    care: [
      "Keep it in a cool room away from heat. Ten days indoors is the limit.",
      "Water when the top inch of soil feels dry. Don't let it sit in standing water.",
      "Move it to a garage or porch for a few days before going outside.",
      "Plant in spring in a spot with sun and good drainage.",
    ],
  },

  // ───────────── ARTIFICIAL ─────────────
  {
    slug: "classic-full-prelit",
    name: "Classic Full Pre-lit Tree",
    category: "artificial",
    species: "Full, hinged",
    tagline: "A tree that looks like a tree, with lights that already work.",
    description:
      "A full-bodied hinged tree in three sections, with PE tips molded from real branches and PVC filler for body. Lights are LED, fused, and wired so a dead bulb doesn't take out the string. Branches are hand-shaped at the factory; plan twenty minutes to fluff it, but it's worth doing.",
    sizes: [
      { id: "6.5", label: "6.5 ft", price: 249, heightMin: 6.5, heightMax: 6.5, dims: "About 44 in wide, 3 sections" },
      { id: "7.5", label: "7.5 ft", price: 329, heightMin: 7.5, heightMax: 7.5, dims: "About 52 in wide, 3 sections" },
      { id: "9", label: "9 ft", price: 499, heightMin: 9, heightMax: 9, dims: "About 62 in wide, 4 sections" },
    ],
    option: {
      name: "Lights",
      values: [
        { id: "warm", label: "Warm white LED" },
        { id: "multi", label: "Multicolor LED" },
        { id: "dual", label: "Dual-color LED (switches)" },
      ],
    },
    facts: { needleRetention: "Permanent", fragrance: "None. Add a Balsam wreath", branchStrength: "Strong, hinged", shape: "Full cone", bestFor: "Rentals, allergies, big rooms, reuse" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Pre-lit"],
    shipsFrom: "North Carolina",
    stock: "in",
    prelit: true,
    fragrance: 0,
    petFriendlier: true,
    rooms: ["living room", "lobby"],
    inTheBox: ART_BOX,
    care: [
      "Fluff each branch tip outward and upward, working bottom to top. The lower the section, the more time it needs.",
      "Store it dry, in the original box or a rolling tree bag.",
      "Never connect more than three sets end to end unless the tag says so.",
    ],
    featured: true,
  },
  {
    slug: "slim-pencil-prelit",
    name: "Slim Pencil Pre-lit Tree",
    category: "artificial",
    species: "Slim, hinged",
    tagline: "Narrow enough for a hallway, tall enough to feel like Christmas.",
    description:
      "A 24-inch-wide column of branches with warm LEDs already strung. Made for corners, entryways, and small apartments where a full tree would block the door. Branch tips are tight and bendable, so you can leave gaps for ornaments or fill it solid.",
    sizes: [
      { id: "6", label: "6 ft", price: 189, heightMin: 6, heightMax: 6, dims: "About 24 in wide" },
      { id: "7.5", label: "7.5 ft", price: 259, heightMin: 7.5, heightMax: 7.5, dims: "About 30 in wide" },
    ],
    facts: { needleRetention: "Permanent", fragrance: "None", branchStrength: "Medium", shape: "Slim column", bestFor: "Hallways, apartments, narrow corners" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Pre-lit"],
    shipsFrom: "North Carolina",
    stock: "in",
    prelit: true,
    fragrance: 0,
    petFriendlier: true,
    rooms: ["entryway", "small space"],
    inTheBox: ART_BOX,
    featured: true,
  },
  {
    slug: "flocked-frosted-tree",
    name: "Flocked Frosted Tree",
    category: "artificial",
    species: "Flocked, hinged",
    tagline: "Snow without the cleanup. Tips are dusted white, not sprayed on thick.",
    description:
      "A 7.5-foot hinged tree with a light flocking that leaves green showing through, so it looks like the morning after a snowfall rather than a cotton ball. Pre-lit with warm-white LEDs. Flocking can shed a little at first; set it up where you can vacuum once.",
    sizes: [{ id: "7.5", label: "7.5 ft", price: 389, heightMin: 7.5, heightMax: 7.5, dims: "About 50 in wide, 3 sections" }],
    facts: { needleRetention: "Permanent", fragrance: "None", branchStrength: "Strong", shape: "Full cone", bestFor: "Winter-white rooms" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Pre-lit", "Flocked"],
    shipsFrom: "North Carolina",
    stock: "low",
    flocked: true,
    prelit: true,
    fragrance: 0,
    rooms: ["living room"],
    inTheBox: ART_BOX,
  },
  {
    slug: "half-tree-wall",
    name: "Half Tree for Walls",
    category: "artificial",
    species: "Half, flat-back",
    tagline: "A tree cut in half. It sits flat to the wall and gives you the floor back.",
    description:
      "A 6-foot flat-backed tree for small rooms, stair landings, and storefront windows. Lights are LED and wired on the visible side only, so the back stays clean against a wall. It stands on a stable steel base and ships assembled in two sections.",
    sizes: [{ id: "6", label: "6 ft", price: 149, heightMin: 6, heightMax: 6, dims: "About 40 in wide, 22 in deep" }],
    facts: { needleRetention: "Permanent", fragrance: "None", branchStrength: "Medium", shape: "Flat-back cone", bestFor: "Walls, windows, stair landings" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Pre-lit"],
    shipsFrom: "North Carolina",
    stock: "in",
    prelit: true,
    fragrance: 0,
    petFriendlier: true,
    rooms: ["small space", "entryway"],
    inTheBox: ART_BOX,
  },
  {
    slug: "upside-down-tree",
    name: "Upside-Down Tree",
    category: "artificial",
    species: "Inverted",
    tagline: "A tree with its point on the floor and its wide end up high. Yes, really.",
    description:
      "Wide at the top and narrow at the bottom, so the floor under it is yours again. Pets and toddlers have a harder time reaching it, and the ornaments sit at eye level. Comes with a ceiling hook and a floor stand so you can choose how to hang it.",
    sizes: [{ id: "7", label: "7 ft", price: 279, heightMin: 7, heightMax: 7, dims: "About 48 in wide at the top" }],
    facts: { needleRetention: "Permanent", fragrance: "None", branchStrength: "Strong", shape: "Inverted cone", bestFor: "Small floors, pets, conversation" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Pre-lit"],
    shipsFrom: "North Carolina",
    stock: "in",
    prelit: true,
    fragrance: 0,
    petFriendlier: true,
    rooms: ["small space", "living room"],
    inTheBox: [...ART_BOX.slice(0, 3), "Ceiling hook and floor stand"],
  },

  // ───────────── COMMERCIAL ─────────────
  {
    slug: "commercial-giant-fir",
    name: "Commercial Giant Fir, Live-Cut",
    category: "commercial",
    species: "Fraser / Noble fir",
    tagline: "9 to 30 feet. Cut to order, delivered on a flatbed, set by our crew.",
    description:
      "For lobbies, mall courts, restaurant patios and town squares. We cut to the height you need, treat the tree with a fire-retardant approved for display, and deliver with a crew that sets it in a water-fed base and anchors it. We can take it down on January 2nd and haul it away for chipping.",
    sizes: [
      { id: "9", label: "9 ft", price: null, heightMin: 9, heightMax: 9 },
      { id: "12", label: "12 ft", price: null, heightMin: 12, heightMax: 12 },
      { id: "15", label: "15 ft", price: null, heightMin: 15, heightMax: 15 },
      { id: "20", label: "20 ft", price: null, heightMin: 20, heightMax: 20 },
      { id: "25", label: "25 ft", price: null, heightMin: 25, heightMax: 25 },
      { id: "30", label: "30 ft", price: null, heightMin: 30, heightMax: 30 },
    ],
    facts: { needleRetention: "Excellent when kept in water-fed base", fragrance: "Medium to strong", branchStrength: "Very strong", shape: "Full pyramid", bestFor: "Lobbies, mall courts, patios, town squares" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Commercial", "Quote only"],
    shipsFrom: "Oregon",
    stock: "quote",
    fragrance: 3,
    rooms: ["lobby", "porch"],
    inTheBox: [
      "Cut-to-order tree, treated and tagged",
      "Delivery by freight or our own truck",
      "Install with anchored, water-fed stand (optional)",
      "Takedown and haul-away (optional)",
    ],
    care: ["We refill the water on a schedule if you add the maintenance plan.", "Keep clear of heat vents and open flame."],
  },
  {
    slug: "commercial-grade-artificial",
    name: "Commercial-Grade Artificial Tree",
    category: "commercial",
    species: "Steel-frame, flame-retardant",
    tagline: "Reusable for ten seasons. Steel frame, LED lighting, stored flat.",
    description:
      "A modular, steel-frame artificial tree in sections that pin together on site. All foliage is flame-retardant (certified to NFPA 701 and UL-listed lighting where specified), and the whole tree breaks down to ship and store. We install it, light it, and strike it at the end of the season.",
    sizes: [
      { id: "9", label: "9 ft", price: null, heightMin: 9, heightMax: 9 },
      { id: "12", label: "12 ft", price: null, heightMin: 12, heightMax: 12 },
      { id: "15", label: "15 ft", price: null, heightMin: 15, heightMax: 15 },
      { id: "20", label: "20 ft", price: null, heightMin: 20, heightMax: 20 },
      { id: "25", label: "25 ft", price: null, heightMin: 25, heightMax: 25 },
      { id: "30", label: "30 ft", price: null, heightMin: 30, heightMax: 30 },
    ],
    facts: { needleRetention: "Permanent", fragrance: "None", branchStrength: "Steel frame", shape: "Full cone", bestFor: "Malls, hotels, offices, repeat displays" },
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Commercial", "Quote only", "Flame-retardant"],
    shipsFrom: "North Carolina",
    stock: "quote",
    prelit: true,
    fragrance: 0,
    rooms: ["lobby"],
    inTheBox: [
      "Modular steel-frame tree",
      "LED lighting, UL-listed",
      "Install and strike by our crew (optional)",
      "Storage cases for the offseason",
    ],
  },

  // ───────────── ADD-ONS ─────────────
  {
    slug: "water-reservoir-stand",
    name: "Water-Reservoir Tree Stand",
    category: "addon",
    addonKind: "stand",
    species: null,
    tagline: "A one-gallon bowl that keeps the cut under water for two days.",
    description:
      "Steel legs, a cast base, and a one-gallon reservoir with a fill window so you can see the level without lying on the floor. Four stainless eye bolts hold the trunk, and the legs fold under for storage.",
    sizes: [
      { id: "up-to-7", label: "Trees up to 7 ft", price: 44, dims: "Fits trunks up to 6 in" },
      { id: "up-to-9", label: "Trees up to 9 ft", price: 59, dims: "Fits trunks up to 8 in" },
    ],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Stand"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Stand with reservoir", "Four eye bolts and a wrench"],
  },
  {
    slug: "classic-metal-stand",
    name: "Classic Metal Stand",
    category: "addon",
    addonKind: "stand",
    species: null,
    tagline: "A plain black steel stand with a deep bowl. Nothing to break.",
    description:
      "A powder-coated steel stand with a 1.5-quart bowl. Not fancy, but it stands for years. Pair it with a skirt to cover the legs.",
    sizes: [{ id: "up-to-7", label: "Trees up to 7 ft", price: 29, dims: "Fits trunks up to 5 in" }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Stand"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Stand and bolts"],
  },
  {
    slug: "heavy-duty-stand",
    name: "Heavy-Duty Stand for 12 ft+",
    category: "addon",
    addonKind: "stand",
    species: null,
    tagline: "Built for the big trees. Cast iron and a three-gallon reservoir.",
    description:
      "A cast-iron base with a 3-gallon reservoir and a four-point trunk clamp, rated for trees up to 20 feet and 250 pounds. Used by our own install crews, and we'll quote you anchor cables if you're setting a tree in a public space.",
    sizes: [{ id: "12-20", label: "Trees 12–20 ft", price: 189, dims: "Fits trunks up to 10 in. 38 lb." }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Stand"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Cast-iron stand", "Trunk clamp bolts", "Anchor ring points"],
  },
  {
    slug: "red-velvet-tree-skirt",
    name: "Red Velvet Tree Skirt",
    category: "addon",
    addonKind: "skirt",
    species: null,
    tagline: "Berry-red velvet with a plain cotton backing. Washes better than it looks.",
    description:
      "A 48-inch skirt of cotton velvet in the red of old holiday cards, trimmed with a simple brass-tone snap closure. Heavy enough to lie flat and cover a stand and a water spill.",
    sizes: [{ id: "48", label: '48"', price: 36, dims: "48 in diameter" }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Skirt"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["One tree skirt"],
  },
  {
    slug: "burlap-tree-collar",
    name: "Burlap and Wood Tree Collar",
    category: "addon",
    addonKind: "skirt",
    species: null,
    tagline: "A woven basket that hides the stand. Better for homes with cats.",
    description:
      "A woven willow collar lined with burlap that surrounds the stand and keeps pets away from the water. Fits most 18-inch stands.",
    sizes: [{ id: "22", label: '22"', price: 54, dims: "22 in wide, 12 in tall" }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Skirt"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["One woven collar"],
  },
  {
    slug: "fraser-fir-wreath",
    name: "Fresh Fraser Fir Wreath",
    category: "addon",
    addonKind: "wreath",
    species: null,
    tagline: "Hand-wired on a steel ring the week it ships. Smells like the farm.",
    description:
      "Wired by hand in our shop from Fraser fir tips, with a cluster of cones and a plain ribbon. Hangs from a hook or a ribbon and lasts four to five weeks outdoors in the cold, two to three indoors.",
    sizes: [
      { id: "24", label: '24"', price: 39, dims: "24 in across" },
      { id: "36", label: '36"', price: 69, dims: "36 in across" },
      { id: "48", label: '48"', price: 119, dims: "48 in across" },
    ],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 3,
    rooms: [],
    inTheBox: ["One wreath, shipped flat", "Hanging loop on the back"],
  },
  {
    slug: "fresh-garland",
    name: "Fresh Evergreen Garland",
    category: "addon",
    addonKind: "garland",
    species: null,
    tagline: "Mixed fir and cedar on a rope core. Drape it on stairs, mantels, door frames.",
    description:
      "A rope-cored garland of Fraser fir and Western red cedar, tied by hand in 9- or 18-foot lengths. It's heavy and full, so use hooks rated for the weight. Add lights, ribbon, or nothing at all.",
    sizes: [
      { id: "9ft", label: "9 ft", price: 54, dims: "9 ft long, about 10 in wide" },
      { id: "18ft", label: "18 ft", price: 98, dims: "18 ft long, about 10 in wide" },
    ],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Fresh cut"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 3,
    rooms: [],
    inTheBox: ["One garland, coiled and boxed"],
  },
  {
    slug: "glass-ornament-set",
    name: "Hooks and Glass Ornament Set",
    category: "addon",
    addonKind: "ornaments",
    species: null,
    tagline: "Thirty plain glass balls in cranberry, brass and ivory, with brass hooks.",
    description:
      "A set of 30 mouth-blown glass ornaments in three colors that go with our palette: cranberry, brass, and ivory. Packed in a divided box that doubles as storage. Includes a bag of 50 brass hooks.",
    sizes: [{ id: "30", label: "Set of 30", price: 34, dims: "2.4 in each" }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Ornaments"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["30 glass ornaments", "50 brass hooks", "Divided storage box"],
  },
  {
    slug: "tree-removal-bags",
    name: "Tree Removal and Disposal Bags",
    category: "addon",
    addonKind: "bags",
    species: null,
    tagline: "Slide it on in January, drag it out, and don't vacuum the hallway for a week.",
    description:
      "A heavy-duty bag that goes around the tree before you take it down. Fits trees up to 9 feet. Pull it up from the base and you've caught nearly every needle. Two in a pack.",
    sizes: [{ id: "2pk", label: "2-pack", price: 12, dims: "Fits up to 9 ft" }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Cleanup"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Two bags"],
  },
  {
    slug: "tree-preservative",
    name: "Tree Preservative",
    category: "addon",
    addonKind: "care",
    species: null,
    tagline: "Sugar, minerals and a pinch of acid. Plain water works. This works a bit better.",
    description:
      "A powder that mixes into the stand water to keep the cut sap from closing too fast. It won't keep a bad tree fresh, but it'll help a good one keep needles an extra week. One bag treats about five fills.",
    sizes: [{ id: "8oz", label: "8 oz bag", price: 9, dims: "Treats 5 gallons" }],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Care"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["One 8 oz bag"],
  },
  {
    slug: "replacement-bulbs",
    name: "Replacement LED Bulb Kit",
    category: "addon",
    addonKind: "bulbs",
    species: null,
    tagline: "Fifty spare bulbs and fuses for our pre-lit trees. Keep them in the box.",
    description:
      "Spare warm-white LED bulbs, multi-color bulbs, and 10 replacement fuses that fit every pre-lit tree we sell. Comes with a bulb puller and a one-page guide to finding the one dead bulb.",
    sizes: [
      { id: "warm", label: "Warm white, 50", price: 8, dims: "50 bulbs, 10 fuses" },
      { id: "multi", label: "Multicolor, 50", price: 8, dims: "50 bulbs, 10 fuses" },
    ],
    images: [], // set in copy.ts: /images/<slug>.webp
    badges: ["Spare parts"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["50 bulbs", "10 fuses", "Bulb puller"],
  },

  // ───────────── DECORATIONS ─────────────
  {
    slug: "christmas-ribbons",
    name: "Christmas Ribbons",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Wired satin ribbon in deep red, gold and forest green. Weave it through the branches or tie bows.",
    description:
      "Three 25-foot rolls of 2.5-inch wired ribbon. The wire edge holds a shape, so you can loop it down the tree in soft waves or twist it into bows that stay put all season.",
    sizes: [
      { id: "3pk", label: "3 rolls, 25 ft each", price: 18, dims: "2.5 in wide" },
    ],
    images: [{ src: "/images/christmas-ribbons.webp", alt: "Christmas Ribbons ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Three ribbon rolls"],
  },
  {
    slug: "candy-canes",
    name: "Candy Cane Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Red-and-white striped canes that hang straight on any branch. Shatterproof.",
    description:
      "A box of 24 shatterproof candy cane ornaments with a glossy finish. Hook-shaped, so they hang without wire. Safe for homes with kids and pets.",
    sizes: [
      { id: "24", label: "Set of 24", price: 14, dims: "6 in each" },
    ],
    images: [{ src: "/images/candy-canes.webp", alt: "Candy Cane Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["24 candy cane ornaments"],
  },
  {
    slug: "snowflake-ornaments",
    name: "Snowflake Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Glittered white and silver snowflakes that catch the light from your tree.",
    description:
      "Twelve acrylic snowflakes in four designs, finished with fine glitter. Light enough for the thinnest branch tips, and each comes with a silver hanging cord.",
    sizes: [
      { id: "12", label: "Set of 12", price: 16, dims: "4 in across" },
    ],
    images: [{ src: "/images/snowflake-ornaments.webp", alt: "Snowflake Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["12 snowflakes", "Hanging cords"],
  },
  {
    slug: "christmas-balls",
    name: "Christmas Ball Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Shatterproof baubles in matte, shiny and glitter finishes.",
    description:
      "A mixed set of shatterproof ornaments in red, gold and green, with matte, gloss and glitter finishes. Caps are glued on so they don't pop off when you pack them away.",
    sizes: [
      { id: "36", label: "Set of 36, mixed sizes", price: 29, dims: "1.5 to 3 in" },
      { id: "60", label: "Set of 60, mixed sizes", price: 44, dims: "1.5 to 3 in" },
    ],
    images: [{ src: "/images/christmas-balls.webp", alt: "Christmas Ball Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Shatterproof ornaments", "Hooks", "Storage box"],
  },
  {
    slug: "angel-tree-topper",
    name: "Angel Tree Topper",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "A gold-and-ivory angel with spread wings to finish the top of the tree.",
    description:
      "An angel with a fabric gown, gold wings and a hollow cone base that slips over the top branch. Lightweight, so it won't bend a fresh tree's leader.",
    sizes: [
      { id: "10in", label: "10 in", price: 24, dims: "Fits tips up to 1 in" },
      { id: "14in", label: "14 in", price: 34, dims: "Fits tips up to 1.5 in" },
    ],
    images: [{ src: "/images/angel-tree-topper.webp", alt: "Angel Tree Topper ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["One angel topper"],
  },
  {
    slug: "christmas-garland",
    name: "Artificial Christmas Garland",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Full, reusable garland for mantels, stairs and doorways.",
    description:
      "A thick PVC garland with 180 bendable tips. Shape it around a banister or along the mantel, then add ribbon, lights or ornaments. Stores flat and comes back every year.",
    sizes: [
      { id: "9ft", label: "9 ft", price: 29, dims: "About 10 in wide" },
      { id: "9ft-lit", label: "9 ft, pre-lit warm white", price: 45, dims: "50 LED lights, battery timer" },
    ],
    images: [{ src: "/images/christmas-garland.webp", alt: "Artificial Christmas Garland ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["One garland"],
  },
  {
    slug: "decorative-bows",
    name: "Decorative Bows",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Ready-made velvet bows for the tree, wreaths and gifts.",
    description:
      "Hand-tied velvet bows with long tails and a twist-tie at the back, so you can fix them to a branch or a wreath in seconds. Pick red or gold.",
    sizes: [
      { id: "red-6", label: "Red, set of 6", price: 19, dims: "8 in wide" },
      { id: "gold-6", label: "Gold, set of 6", price: 19, dims: "8 in wide" },
    ],
    images: [{ src: "/images/decorative-bows.webp", alt: "Decorative Bows ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["6 bows"],
  },
  {
    slug: "miniature-gift-boxes",
    name: "Miniature Gift Box Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Tiny wrapped presents to hang on the branches or tuck under the tree.",
    description:
      "Foam gift boxes wrapped in paper and finished with small ribbon bows, in red, gold, green and white. Each has a loop for hanging.",
    sizes: [
      { id: "12", label: "Set of 12", price: 15, dims: "2 in cubes" },
    ],
    images: [{ src: "/images/miniature-gift-boxes.webp", alt: "Miniature Gift Box Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["12 mini gift boxes"],
  },
  {
    slug: "pine-cones",
    name: "Natural Pine Cones",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Real cones from our farms, dried and lightly frosted at the tips.",
    description:
      "Cones collected on our Oregon and North Carolina farms, kiln-dried so nothing creepy comes inside with them. Tips are dusted white. Hang them, fill a bowl, or wire them into garland.",
    sizes: [
      { id: "24", label: "Bag of 24", price: 12, dims: "2 to 4 in" },
    ],
    images: [{ src: "/images/pine-cones.webp", alt: "Natural Pine Cones ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 1,
    rooms: [],
    inTheBox: ["24 pine cones", "Twine for hanging"],
  },
  {
    slug: "glitter-decorations",
    name: "Glitter Decoration Set",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Glitter stars, sprays and picks that add sparkle anywhere on the tree.",
    description:
      "A mixed set of glitter picks, stars and sprays with wire stems that tuck into branches. Sealed so the glitter stays on the decorations and off the floor.",
    sizes: [
      { id: "20", label: "Set of 20", price: 22, dims: "6 to 12 in" },
    ],
    images: [{ src: "/images/glitter-decorations.webp", alt: "Glitter Decoration Set ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["20 glitter picks and stars"],
  },
  {
    slug: "icicle-ornaments",
    name: "Icicle Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Clear twisted icicles that look like frozen drips under the lights.",
    description:
      "Shatterproof acrylic icicles with a twisted shape that throws light around the room. Hang them from the branch tips for a winter look.",
    sizes: [
      { id: "24", label: "Set of 24", price: 17, dims: "5 in long" },
    ],
    images: [{ src: "/images/icicle-ornaments.webp", alt: "Icicle Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["24 icicles", "Hooks"],
  },
  {
    slug: "christmas-stockings",
    name: "Christmas Stockings",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Big knit stockings with a cuff for names. Room for real presents.",
    description:
      "A cable-knit stocking with a faux-fur cuff and a hanging loop. Large enough for oranges, toys and chocolate. Choose red or cream.",
    sizes: [
      { id: "red", label: "Red, 20 in", price: 19, dims: "20 in long" },
      { id: "cream", label: "Cream, 20 in", price: 19, dims: "20 in long" },
      { id: "set4", label: "Set of 4, mixed", price: 64, dims: "20 in long each" },
    ],
    images: [{ src: "/images/christmas-stockings.webp", alt: "Christmas Stockings ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Stocking(s) with hanging loop"],
  },
  {
    slug: "reindeer-ornaments",
    name: "Reindeer Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Wooden and glitter reindeer to hang or stand on the mantel.",
    description:
      "Six reindeer ornaments in natural wood and gold glitter, each with a ribbon loop. Light enough for any branch.",
    sizes: [
      { id: "6", label: "Set of 6", price: 18, dims: "4 in tall" },
    ],
    images: [{ src: "/images/reindeer-ornaments.webp", alt: "Reindeer Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["6 reindeer ornaments"],
  },
  {
    slug: "santa-claus-ornaments",
    name: "Santa Claus Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Hand-painted Santas in a classic red suit.",
    description:
      "Six hand-painted resin Santa ornaments in different poses, from waving to carrying a sack. Each has a gold hanging cord.",
    sizes: [
      { id: "6", label: "Set of 6", price: 21, dims: "4 in tall" },
    ],
    images: [{ src: "/images/santa-claus-ornaments.webp", alt: "Santa Claus Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["6 Santa ornaments"],
  },
  {
    slug: "snowman-ornaments",
    name: "Snowman Ornaments",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Cheerful snowmen with knit scarves and top hats.",
    description:
      "Six snowman ornaments in soft felt and resin with tiny knit scarves. Each comes with a hanging cord.",
    sizes: [
      { id: "6", label: "Set of 6", price: 18, dims: "4 in tall" },
    ],
    images: [{ src: "/images/snowman-ornaments.webp", alt: "Snowman Ornaments ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["6 snowman ornaments"],
  },
  {
    slug: "wreath-decoration-kit",
    name: "Christmas Wreath Decoration Kit",
    category: "addon",
    addonKind: "decor",
    species: null,
    tagline: "Everything to dress up a plain wreath: berries, cones, bows and picks.",
    description:
      "A kit of red berry picks, pine cones, a velvet bow, small baubles and floral wire. Enough to fully decorate one 24 to 36 inch wreath, ours or yours.",
    sizes: [
      { id: "kit", label: "One kit", price: 26, dims: "Fits 24 to 36 in wreaths" },
    ],
    images: [{ src: "/images/wreath-decoration-kit.webp", alt: "Christmas Wreath Decoration Kit ready to hang on a Christmas tree" }],
    badges: ["Decoration"],
    shipsFrom: "North Carolina",
    stock: "in",
    fragrance: 0,
    rooms: [],
    inTheBox: ["Berry picks", "Pine cones", "Velvet bow", "Mini baubles", "Floral wire"],
  },
];

import { applyCopy } from "./copy";

export const products: Product[] = base.map(applyCopy);
