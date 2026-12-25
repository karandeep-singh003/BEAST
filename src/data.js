// ─────────────────────────────────────────────────────────────────────────────
//  EVERYTHING THE CLIENT MAY WANT TO CHANGE LIVES IN THIS FILE.
//  All numbers below (prices, protein, caffeine, servings, licence) are SAMPLE
//  values in the normal range for this kind of product. Replace them with the
//  real label values before the site goes public. The jars, the nutrition
//  panels, the prices and the WhatsApp message all update from here.
// ─────────────────────────────────────────────────────────────────────────────
export const CONTACT = { phone: '+91 62396 35995', tel: '+916239635995', whatsapp: '916239635995' };
export const LICENCE = 'FSSAI Lic. No. 00000000000000';          // sample: put the real 14-digit number here

// jar finish: the four coats from the client's own sample sheet
export const COATS = {
  black: { body: '#1b1b1d', ink: '#1b1b1d', paper: '#e9bd66', word: '#e9bd66', text: '#e9bd66', lid: '#d2ab74', metal: true },
  cream: { body: '#ecdfce', ink: '#5b0b1c', paper: '#fbf3e6', word: '#5b0b1c', text: '#5b0b1c', lid: '#5c1024', metal: false },
  sky:   { body: '#a7cbe6', ink: '#071b45', paper: '#dcefff', word: '#071b45', text: '#071b45', lid: '#0f2a66', metal: false },
  mint:  { body: '#a8d8b6', ink: '#04362a', paper: '#dff5e4', word: '#04362a', text: '#04362a', lid: '#075a42', metal: false },
};

export const PRODUCTS = {
  whey: {
    id: 'whey', name: 'Whey', full: 'Whey Protein', verb: 'Build', net: '1 kg', servings: 30, scoop: '33 g', price: 2999,
    hero: ['25 g', 'protein per scoop'],
    facts: [['Energy', '132 kcal'], ['Protein', '25 g', 1], ['BCAAs', '5.5 g', 2], ['EAAs', '11.7 g', 2], ['Carbohydrate', '3.5 g', 1], ['Added sugar', '0 g', 2], ['Total fat', '2 g', 1], ['Sodium', '110 mg']],
    ingredients: 'Whey protein concentrate, whey protein isolate, cocoa solids or natural flavour, lecithin, sucralose, digestive enzymes (protease, lactase).',
    use: '1 scoop in 200 ml cold water or milk. After training, or any time you are short on protein.',
    allergen: 'Contains milk.',
    flavours: [
      { id: 'cocoa', name: 'Midnight Cocoa', hi: 'कोको', line: 'Dark cocoa. Tastes like the brownie you skipped.', coat: 'black', world: '#e9cdb0', deep: '#4b2413', tape: '#f4ead9', tapeInk: '#3a1a0d', powder: '#8a5a3c', shade: '#43200f' },
      { id: 'strawberry', name: 'Strawberry Malai', hi: 'मलाई', line: 'Strawberries and cream, minus the regret.', coat: 'cream', world: '#f9bcc3', deep: '#8c1030', tape: '#ef3f5b', tapeInk: '#fff4ee', powder: '#ffdfe2', shade: '#e2607a' },
      { id: 'kesar', name: 'Kesar Pista', hi: 'केसर', line: 'Saffron and pistachio. Shaadi dessert, gym macros.', coat: 'cream', world: '#ffd277', deep: '#7c3f00', tape: '#f59a13', tapeInk: '#2c1a02', powder: '#fff0c0', shade: '#e0921c' },
    ],
  },
  creatine: {
    id: 'creatine', name: 'Creatine', full: 'Creatine Monohydrate', verb: 'Lift', net: '250 g', servings: 83, scoop: '3 g', price: 899,
    hero: ['3 g', 'creatine per scoop'],
    facts: [['Energy', '0 kcal'], ['Creatine monohydrate', '3 g', 1], ['Mesh size', '200'], ['Sugar', '0 g'], ['Fillers', '0 g']],
    ingredients: 'Creatine monohydrate (micronised).',
    use: '1 scoop a day in 200 ml water. Any time. Every day, rest days too.',
    allergen: 'Drink enough water through the day.',
    note: 'One ingredient. We counted twice.',
    flavours: [
      { id: 'pure', name: 'Pure', hi: 'सादा', line: 'No flavour. No colour. Hides in anything you drink.', coat: 'sky', world: '#dbeaf6', deep: '#0c2b66', tape: '#ffffff', tapeInk: '#0b255c', powder: '#ffffff', shade: '#9dbbdc' },
      { id: 'nimbu', name: 'Nimbu Soda', hi: 'नींबू', line: 'Sharp, salty, cold. The stall outside the gym.', coat: 'sky', world: '#f1ee9a', deep: '#4c5200', tape: '#e4f03a', tapeInk: '#232800', powder: '#ffffef', shade: '#c5c84a' },
    ],
  },
  pre: {
    id: 'pre', name: 'Pre-Workout', full: 'Pre-Workout', verb: 'Go', net: '300 g', servings: 25, scoop: '12 g', price: 1499,
    hero: ['200 mg', 'caffeine per scoop'],
    facts: [['Energy', '14 kcal'], ['L-Citrulline malate', '6 g', 1], ['Beta-alanine', '3.2 g', 1], ['L-Tyrosine', '500 mg', 1], ['Caffeine', '200 mg', 1], ['Added sugar', '0 g']],
    ingredients: 'L-citrulline malate (2:1), beta-alanine, L-tyrosine, caffeine anhydrous, citric acid, natural flavour, salt, sucralose.',
    use: '1 scoop in 250 ml cold water, 20 minutes before training. Never more than one a day.',
    callouts: [['200 mg', 'caffeine', 'About two cups of coffee.'], ['6 g', 'citrulline malate', 'A full dose, not a sprinkle.'], ['3.2 g', 'beta-alanine', 'Your skin may tingle. That is this, and it is normal.']],
    allergen: 'High caffeine. Not for under 18s, pregnancy, or late evenings.',
    flavours: [
      { id: 'guava', name: 'Guava Chilli', hi: 'अमरूद', line: 'Amrood with mirch. Sweet first, then it bites.', coat: 'mint', world: '#ffa394', deep: '#7d0f12', tape: '#ff4f45', tapeInk: '#fff6ec', powder: '#ffe6de', shade: '#e8453f' },
      { id: 'khatta', name: 'Kala Khatta', hi: 'खट्टा', line: 'The gola of your childhood, with 200 mg of caffeine.', coat: 'mint', world: '#cbb6f3', deep: '#33105e', tape: '#5a22a6', tapeInk: '#fbeaff', powder: '#7d3fc4', shade: '#3a1272' },
      { id: 'aam', name: 'Kaccha Aam', hi: 'कच्चा आम', line: 'Raw mango and black salt. Wakes your jaw first.', coat: 'mint', world: '#e2ea74', deep: '#3b4a00', tape: '#ffd21f', tapeInk: '#2c2a00', powder: '#fdffdc', shade: '#9fb01e' },
    ],
  },
};
export const ORDER = ['whey', 'creatine', 'pre'];
export const rupee = (n) => '₹' + n.toLocaleString('en-IN');
