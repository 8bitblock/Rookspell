/* ROOKSPELL — card data (shared source of truth for the codex) */
window.ROOKSPELL_CARDS = [
  {
    id: "double-step", name: "Double Step",
    category: "Tempo & Movement", cat: "tempo",
    rarity: "common", icon: "i-double-step",
    target: "A pawn",
    desc: "Give a pawn a fresh two-square leap — even one that has already moved.",
    flavor: "The pawn remembers what it was to be young."
  },
  {
    id: "royal-decree", name: "Royal Decree",
    category: "Tempo & Movement", cat: "tempo",
    rarity: "rare", icon: "i-royal-decree",
    target: "Your king",
    desc: "Your king strides one extra square this turn — never into check.",
    flavor: "A king's stride is measured in laws, not squares."
  },
  {
    id: "knights-charge", name: "Knight's Charge",
    category: "Tempo & Movement", cat: "tempo",
    rarity: "rare", icon: "i-knights-charge",
    target: "Your next knight",
    desc: "Your next knight moves twice in a single turn.",
    flavor: "Two hooves, one breath."
  },
  {
    id: "sidestep", name: "Sidestep",
    category: "Tempo & Movement", cat: "tempo",
    rarity: "common", icon: "i-sidestep",
    target: "Two of your pieces",
    desc: "Swap two of your own adjacent pieces. No move spent.",
    flavor: "A quiet shuffle while no one is watching."
  },
  {
    id: "bulwark", name: "Bulwark",
    category: "Defense & Recovery", cat: "defense",
    rarity: "common", icon: "i-bulwark",
    target: "A pawn",
    desc: "Shield a chosen pawn. It can't be captured — not even en passant — until your next turn.",
    flavor: "Stone answers steel."
  },
  {
    id: "recastle", name: "Recastle",
    category: "Defense & Recovery", cat: "defense",
    rarity: "rare", icon: "i-recastle",
    target: "Yourself",
    desc: "Restore your right to castle, even after your king has moved.",
    flavor: "History, gently rewritten in the king's favour."
  },
  {
    id: "field-mend", name: "Field Mend",
    category: "Defense & Recovery", cat: "defense",
    rarity: "legendary", icon: "i-field-mend",
    target: "A fallen piece",
    desc: "Resurrect a captured knight or bishop back onto its home square.",
    flavor: "Death is a suggestion the battlefield politely declines."
  },
  {
    id: "gambit", name: "Gambit",
    category: "Defense & Recovery", cat: "defense",
    rarity: "common", icon: "i-gambit",
    target: "Your pawn",
    desc: "Sacrifice one of your own pawns to draw two cards at once.",
    flavor: "Give a little. Take a lot."
  },
  {
    id: "veil", name: "Veil",
    category: "Board Control & Trickery", cat: "control",
    rarity: "rare", icon: "i-veil",
    target: "Your move",
    desc: "Hide your move from your opponent. Against the AI it plays genuinely blind — answering a board where your move never happened.",
    flavor: "Your move happened. Prove it."
  },
  {
    id: "smoked-out", name: "Smoked Out",
    category: "Board Control & Trickery", cat: "control",
    rarity: "epic", icon: "i-smoked-out",
    target: "The board",
    desc: "Drop a fog of war only you can see through. Your opponent — and the AI — is blinded to whatever moves inside it.",
    flavor: "What they cannot see, they cannot stop."
  },
  {
    id: "slime", name: "Slime",
    category: "Board Control & Trickery", cat: "control",
    rarity: "epic", icon: "i-slime",
    target: "The board",
    desc: "Splatter sticky terrain onto the board. Pieces creep one square in, shuffle freely within, and step one out — and short-range pieces lose a square of reach.",
    flavor: "The board grows teeth of tar."
  },
  {
    id: "time-bank", name: "Time Bank",
    category: "Board Control & Trickery", cat: "control",
    rarity: "common", icon: "i-time-bank",
    target: "Your clock",
    desc: "Bank thirty seconds onto your clock when the pressure is on.",
    flavor: "Borrow a breath from the future."
  }
];

window.ROOKSPELL_RARITIES = {
  common:    { label: "Common",    note: "Turns up often" },
  rare:      { label: "Rare",      note: "A welcome sight" },
  epic:      { label: "Epic",      note: "Rarely drawn" },
  legendary: { label: "Legendary", note: "Almost never" }
};
