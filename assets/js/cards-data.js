/* =====================================================================
   ROOKSPELL - the deck, as shipped.

   GENERATED from the game's card_data.gd by tools/gen-cards.ps1.
   Card names and rules text are copied verbatim from the game, so the
   site can never describe a card differently from how it plays.
   Do not hand-edit - re-run the generator instead.
   ===================================================================== */
window.ROOKSPELL_CARDS = [
  { id: "double_step", name: "Double Step", rarity: "common", cat: "tempo", category: "Tempo & Movement", icon: "i-double-step",
    desc: "A pawn may advance two squares again, even after it has moved." },
  { id: "time_bank", name: "Time Bank", rarity: "common", cat: "tempo", category: "Tempo & Movement", icon: "i-time-bank",
    desc: "Add 30 seconds to your clock in a 5-minute game; the amount scales with the match's starting clock." },
  { id: "recastle", name: "Recastle", rarity: "uncommon", cat: "defense", category: "Defence & Recovery", icon: "i-recastle",
    desc: "Restore your right to castle, even if the king has moved." },
  { id: "veil", name: "Veil", rarity: "uncommon", cat: "control", category: "Control & Trickery", icon: "i-veil",
    desc: "Hide your next move's origin and destination until after your opponent replies. In solo play, the AI plans from the position before that move." },
  { id: "decree", name: "Royal Decree", rarity: "uncommon", cat: "tempo", category: "Tempo & Movement", icon: "i-decree",
    desc: "Your king may step one extra square this turn (not into check)." },
  { id: "bulwark", name: "Bulwark", rarity: "uncommon", cat: "defense", category: "Defence & Recovery", icon: "i-bulwark",
    desc: "A chosen pawn cannot be captured until your next turn." },
  { id: "knights_charge", name: "Knight's Charge", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-knights-charge",
    desc: "Your next knight may make a second move this turn." },
  { id: "sacrifice", name: "Gambit", rarity: "uncommon", cat: "hand", category: "Hand & Economy", icon: "i-gambit",
    desc: "Sacrifice one of your pawns, then draw two cards." },
  { id: "swap", name: "Sidestep", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-sidestep",
    desc: "Swap the files of two of your own adjacent pieces." },
  { id: "smoke", name: "Smoked Out", rarity: "epic", cat: "control", category: "Control & Trickery", icon: "i-smoke",
    desc: "Cover a 3×3 area in fog for three half-moves. Only the caster can see pieces inside; opponents and the solo AI are blind to them." },
  { id: "slime", name: "Slime", rarity: "epic", cat: "control", category: "Control & Trickery", icon: "i-slime",
    desc: "Cover a plus-shaped patch for three half-moves. Both sides move only one square into or out of it; sliders roam within, while short-range pieces cannot enter its deep centre." },
  { id: "field_mend", name: "Field Mend", rarity: "epic", cat: "defense", category: "Defence & Recovery", icon: "i-field-mend",
    desc: "Return one captured bishop or knight to its vacant original starting square." },
  { id: "pawn_rush", name: "Pawn Rush", rarity: "common", cat: "tempo", category: "Tempo & Movement", icon: "i-pawn-rush",
    desc: "A pawn on its home rank may advance three squares this turn." },
  { id: "reinforce", name: "Reinforcements", rarity: "rare", cat: "hand", category: "Hand & Economy", icon: "i-reinforce",
    desc: "Draw two cards immediately, with no sacrifice required." },
  { id: "fortify", name: "Fortify", rarity: "rare", cat: "defense", category: "Defence & Recovery", icon: "i-fortify",
    desc: "Choose two pawns; neither can be captured until your next turn." },
  { id: "feint", name: "Feint", rarity: "rare", cat: "control", category: "Control & Trickery", icon: "i-feint",
    desc: "Hide your next move until after the opponent replies and show a plausible decoy move in its place." },
  { id: "tempo", name: "Tempo", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-tempo",
    desc: "In a 5-minute game, gain 15 seconds and take 5 from your opponent; both amounts scale with the starting clock." },
  { id: "castling_gate", name: "Castling Gate", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-castling-gate",
    desc: "Swap your king with either of your rooks, ignoring the usual castling rules." },
  { id: "diagonal_dash", name: "Diagonal Dash", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-diagonal-dash",
    desc: "Your next bishop may leap over the first piece blocking its diagonal." },
  { id: "conscript", name: "Conscript", rarity: "rare", cat: "defense", category: "Defence & Recovery", icon: "i-conscript",
    desc: "Place a new pawn on any empty square of your second rank." },
  { id: "tremor", name: "Tremor", rarity: "epic", cat: "control", category: "Control & Trickery", icon: "i-tremor",
    desc: "Shake the board — every piece on the outer ring is jolted one square toward the centre." },
  { id: "firewall", name: "Firewall", rarity: "epic", cat: "control", category: "Control & Trickery", icon: "i-firewall",
    desc: "Ignite one entire file for four half-moves. Every square in that file is impassable: no piece may land there or pass through." },
  { id: "time_stop", name: "Time Stop", rarity: "legendary", cat: "tempo", category: "Tempo & Movement", icon: "i-time-stop",
    desc: "Take two moves in a row before your opponent may reply." },
  { id: "resurrect", name: "Resurrection", rarity: "legendary", cat: "defense", category: "Defence & Recovery", icon: "i-resurrect",
    desc: "Return any captured piece type to any empty square on your home rank." },
  { id: "turncoat", name: "Turncoat", rarity: "legendary", cat: "defense", category: "Defence & Recovery", icon: "i-turncoat",
    desc: "Place an enemy piece you have captured onto an empty square of your home rank, turned to fight for you. Needs a captured enemy piece and an open home square." },
  { id: "mulligan", name: "Mulligan", rarity: "common", cat: "hand", category: "Hand & Economy", icon: "i-mulligan",
    desc: "Discard the rest of your hand and draw a fresh card for each one." },
  { id: "militia", name: "Militia March", rarity: "uncommon", cat: "tempo", category: "Tempo & Movement", icon: "i-militia",
    desc: "All of your pawns may advance two squares this turn, even those that have already moved." },
  { id: "knighthood", name: "Knighthood", rarity: "rare", cat: "defense", category: "Defence & Recovery", icon: "i-knighthood",
    desc: "Dub one of your pawns on the opponent's half of the board: it becomes a knight." },
  { id: "spyglass", name: "Spyglass", rarity: "rare", cat: "control", category: "Control & Trickery", icon: "i-spyglass",
    desc: "Peek at every card in your opponent's hand." },
  { id: "petrify", name: "Petrify", rarity: "epic", cat: "control", category: "Control & Trickery", icon: "i-petrify",
    desc: "Turn an enemy piece to stone (not the king): it cannot move until your next turn." },
  { id: "arcane_draft", name: "Arcane Draft", rarity: "epic", cat: "hand", category: "Hand & Economy", icon: "i-arcane-draft",
    desc: "Choose any built-in spell you have discovered and add it to your hand." },
  { id: "echo_sigil", name: "Echo Sigil", rarity: "rare", cat: "hand", category: "Hand & Economy", icon: "i-echo-sigil",
    desc: "Return your most recently played Common, Uncommon, or Rare spell to your hand. Cannot recover Echo Sigil." },
  { id: "quarry_mark", name: "Quarry Mark", rarity: "uncommon", cat: "hand", category: "Hand & Economy", icon: "i-quarry-mark",
    desc: "Mark an enemy non-king piece until the end of this turn. Capture it with your next move to draw one additional spell." },
  { id: "transmutation", name: "Transmutation", rarity: "uncommon", cat: "hand", category: "Hand & Economy", icon: "i-transmutation",
    desc: "Discard another spell and draw one exactly one rarity higher. A Legendary becomes a different Legendary." },
  { id: "claim_jumper", name: "Claim Jumper", rarity: "epic", cat: "hand", category: "Hand & Economy", icon: "i-claim-jumper",
    desc: "Before your next turn, the first capture reward your opponent earns goes to your hand instead. The ward is visible." },
  { id: "sidewind", name: "Sidewind", rarity: "common", cat: "tempo", category: "Tempo & Movement", icon: "i-sidewind",
    desc: "Choose a pawn. This turn it may move diagonally forward into an empty square, but it cannot promote using Sidewind." },
  { id: "masquerade", name: "Masquerade", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-masquerade",
    desc: "Choose a bishop or knight. For its next move, it uses the other piece's movement, then returns to normal." },
  { id: "runic_mine", name: "Runic Mine", rarity: "rare", cat: "control", category: "Control & Trickery", icon: "i-runic-mine",
    desc: "Mark an empty square visibly. The first enemy non-king piece to land there becomes petrified through its following turn." },
  { id: "clockwork_square", name: "Clockwork Square", rarity: "epic", cat: "control", category: "Control & Trickery", icon: "i-clockwork",
    desc: "Choose a king-free 2×2 area and rotate all four contents, including empty squares, clockwise. It cannot expose your king." },
  { id: "royal_recall", name: "Royal Recall", rarity: "rare", cat: "tempo", category: "Tempo & Movement", icon: "i-royal-recall",
    desc: "Move one of your bishops, knights, or rooks beside your king. It is locked for the rest of this turn and all of your next turn." },
  { id: "mistaken_identity", name: "Mistaken Identity", rarity: "legendary", cat: "control", category: "Control & Trickery", icon: "i-mistaken",
    desc: "Mark any non-pawn, non-king piece as a false king for one round. If checked, it must escape; false checkmate only ends this spell. If its escape exposes the real king, move the king immediately." }
];

/* Rarity presentation. The colours and draw weights below are the RARITY and
   ARCANE_WEIGHTS tables from card_data.gd, so the odds shown on the site are
   the odds the game actually rolls. */
window.ROOKSPELL_RARITIES = {
  common:    { label: "Common",    color: "#a3abb8", weight: 100, arcane: 35 },
  uncommon:  { label: "Uncommon",  color: "#66cc76", weight:  60, arcane: 35 },
  rare:      { label: "Rare",      color: "#529af5", weight:  25, arcane: 30 },
  epic:      { label: "Epic",      color: "#b06eed", weight:  10, arcane: 22 },
  legendary: { label: "Legendary", color: "#f7ad3d", weight:   5, arcane: 14 }
};

window.ROOKSPELL_RARITY_ORDER = ["common", "uncommon", "rare", "epic", "legendary"];

window.ROOKSPELL_CATEGORIES = [
  { key: "tempo",   label: "Tempo & Movement" },
  { key: "defense", label: "Defence & Recovery" },
  { key: "control", label: "Control & Trickery" },
  { key: "hand",    label: "Hand & Economy" }
];