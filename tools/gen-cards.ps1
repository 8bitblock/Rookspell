# Generates assets/js/cards-data.js from the game's card_data.gd, so the site's card
# text can never drift from the deck that actually ships.
#
#   powershell -File tools/gen-cards.ps1 -Source ..\..\card_data.gd
#
# Every card id must have a category + icon mapping below; the script fails loudly on an
# unmapped id, which is the signal that a new card needs an icon in assets/js/icons.js.

param(
  [string]$Source = (Join-Path $PSScriptRoot '..\..\..\card_data.gd'),
  [string]$Dest   = (Join-Path $PSScriptRoot '..\assets\js\cards-data.js')
)

$ErrorActionPreference = 'Stop'

# id -> @(category key, icon id). Categories group cards by what they actually do.
$meta = @{
  double_step       = @('tempo','i-double-step')
  pawn_rush         = @('tempo','i-pawn-rush')
  militia           = @('tempo','i-militia')
  sidewind          = @('tempo','i-sidewind')
  knights_charge    = @('tempo','i-knights-charge')
  swap              = @('tempo','i-sidestep')
  decree            = @('tempo','i-decree')
  castling_gate     = @('tempo','i-castling-gate')
  diagonal_dash     = @('tempo','i-diagonal-dash')
  masquerade        = @('tempo','i-masquerade')
  royal_recall      = @('tempo','i-royal-recall')
  time_stop         = @('tempo','i-time-stop')
  time_bank         = @('tempo','i-time-bank')
  tempo             = @('tempo','i-tempo')

  bulwark           = @('defense','i-bulwark')
  fortify           = @('defense','i-fortify')
  recastle          = @('defense','i-recastle')
  field_mend        = @('defense','i-field-mend')
  resurrect         = @('defense','i-resurrect')
  conscript         = @('defense','i-conscript')
  knighthood        = @('defense','i-knighthood')
  turncoat          = @('defense','i-turncoat')

  veil              = @('control','i-veil')
  feint             = @('control','i-feint')
  smoke             = @('control','i-smoke')
  slime             = @('control','i-slime')
  firewall          = @('control','i-firewall')
  tremor            = @('control','i-tremor')
  petrify           = @('control','i-petrify')
  runic_mine        = @('control','i-runic-mine')
  clockwork_square  = @('control','i-clockwork')
  spyglass          = @('control','i-spyglass')
  mistaken_identity = @('control','i-mistaken')

  sacrifice         = @('hand','i-gambit')
  reinforce         = @('hand','i-reinforce')
  mulligan          = @('hand','i-mulligan')
  arcane_draft      = @('hand','i-arcane-draft')
  echo_sigil        = @('hand','i-echo-sigil')
  quarry_mark       = @('hand','i-quarry-mark')
  transmutation     = @('hand','i-transmutation')
  claim_jumper      = @('hand','i-claim-jumper')
}

$catNames = @{
  tempo   = 'Tempo & Movement'
  defense = 'Defence & Recovery'
  control = 'Control & Trickery'
  hand    = 'Hand & Economy'
}

$times = [string][char]0x00D7   # multiplication sign, for "3x3" -> "3<x>3"

$text = [System.IO.File]::ReadAllText((Resolve-Path $Source))
$pool = [regex]::Match($text, '(?s)const POOL := \[(.*?)\n\]').Groups[1].Value
$cards = [regex]::Matches($pool,
  '(?s)\{"id":\s*"(?<id>[a-z_]+)",\s*"rarity":\s*(?<r>[A-Z]+),\s*"title":\s*"(?<t>[^"]*)",\s*(?:\r?\n)?\s*"desc":\s*"(?<d>[^"]*)"')

if ($cards.Count -eq 0) { throw "No cards parsed from $Source" }

$rows = foreach ($m in $cards) {
  $id = $m.Groups['id'].Value
  if (-not $meta.ContainsKey($id)) {
    throw ("No category/icon mapping for card id '{0}'. Add it to tools/gen-cards.ps1 and add the icon to assets/js/icons.js." -f $id)
  }

  # Card faces are authored for the in-game renderer; the site sets titles in title case.
  $title = $m.Groups['t'].Value
  if ($title -eq 'Smoked out') { $title = 'Smoked Out' }

  $desc = $m.Groups['d'].Value
  $desc = $desc.Replace('3x3', ('3{0}3' -f $times)).Replace('2x2', ('2{0}2' -f $times))

  '  { id: "' + $id +
  '", name: "' + $title.Replace('"', '\"') +
  '", rarity: "' + $m.Groups['r'].Value.ToLower() +
  '", cat: "' + $meta[$id][0] +
  '", category: "' + $catNames[$meta[$id][0]] +
  '", icon: "' + $meta[$id][1] + '",' + "`n" +
  '    desc: "' + $desc.Replace('"', '\"') + '" }'
}

$header = @"
/* =====================================================================
   ROOKSPELL - the deck, as shipped.

   GENERATED from the game's card_data.gd by tools/gen-cards.ps1.
   Card names and rules text are copied verbatim from the game, so the
   site can never describe a card differently from how it plays.
   Do not hand-edit - re-run the generator instead.
   ===================================================================== */
window.ROOKSPELL_CARDS = [
"@

$footer = @"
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
"@

$out = ($header + "`n" + ($rows -join ",`n") + "`n" + $footer) -replace "`r`n", "`n"
[System.IO.File]::WriteAllText((New-Object System.IO.FileInfo $Dest).FullName, $out, (New-Object System.Text.UTF8Encoding $false))

Write-Host ("Wrote {0} cards to {1}" -f $cards.Count, $Dest)
