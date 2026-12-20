# Synergy towers

Generated from `test/index.html` (`SYNERGY`, `SYN_KIT`). 306 towers: two for every pair of the 18 elements.

## How they work

- **Unlock:** hold both elements. Each tower sits in its *lead* element's build line, just before the Bulwark Stake.
- **Lead:** the tower fires the way its lead fires (shape), stands on the lead's art with a crest in the partner's colour, and deals the lead's attack type.
- **Roles:** every pair has one CONTROL and one DAMAGE tower. The control tower is led by whichever element scores higher on control (table below); the damage tower by the other.
- **Control towers** cost 300g, aim at ~200 dps on one target, and SET UP: a creep they hit takes +15% from your towers of either element for 2.5s.
- **Damage towers** cost 340g, aim at ~330 dps, FOLLOW THROUGH (+35% on a slowed, stunned, frozen or rooted creep) and RALLY (your towers of either element within 2.2 cells deal +10%).
- **Both:** every hit marks the creep with both elements, so the tower sets off its pair's reaction by itself (at most once every 2.5s per tower) and primes both for your other towers.
- **The partner's touch:** each element lends one behaviour of its own, and no two are alike, so no two synergy towers are mechanically the same.
- Tier codes are `100 + the partner's index in races`, outside `TOWERS`, so no existing tier index moved. Water Polo keeps its own engine.

## What each element lends as a partner

| Element | Touch |
|---|---|
| ❄ Ice | a 15% chill |
| ✹ Fire | a 12%-a-second burn |
| ◒ Earth | a 12% chance to stun 0.3s |
| ⌁ Tech | ignores 4 armour |
| ◇ Crystal | refraction: its mark takes 10% more from every tower for 2s |
| ☣ Poison | a light venom |
| ⬟ Stone | every hit cracks 6% more of its armour, up to 30%, for 4s |
| ϟ Electricity | arcs 30% to one more creep |
| ◉ Gravity | a 15% chance to shove it 0.6 cells back |
| ⌖ Beam | +1 range |
| 刃 Ninja | marked for death: every 3rd hit on the same creep deals +50% |
| 〰 Wind | a 10% slow and +25% against fliers |
| 💧 Water | leaves a puddle under its mark for 3s (ground creeps wade through it 25% slower, and a Water tower standing in one reaches further) |
| ✧ Chaos | 20% of the hit through armour |
| ◆ Gem | kills pay 2 extra gold |
| ☾ Dark | +25% against the wounded |
| ☀ Light | +25% against fresh creeps |
| 🏀 Sports | a hot streak of +3% a hit, to +30% |

## Control scores

| Element | Score | Reads as |
|---|---|---|
| ◉ Gravity | 0.95 | control |
| ❄ Ice | 0.90 | control |
| 💧 Water | 0.85 | control |
| 〰 Wind | 0.75 | control |
| ◒ Earth | 0.65 | control |
| ◆ Gem | 0.55 | hybrid |
| 🏀 Sports | 0.50 | hybrid |
| ☣ Poison | 0.45 | hybrid |
| ϟ Electricity | 0.38 | hybrid |
| ◇ Crystal | 0.32 | hybrid |
| ⌁ Tech | 0.27 | damage |
| ☀ Light | 0.22 | damage |
| ⌖ Beam | 0.18 | damage |
| ⬟ Stone | 0.15 | damage |
| ☾ Dark | 0.12 | damage |
| ✧ Chaos | 0.10 | damage |
| ✹ Fire | 0.08 | damage |
| 刃 Ninja | 0.05 | damage |

## Every pair

| Pair | Reaction | Control tower (lead) | Damage tower (lead) |
|---|---|---|---|
| ❄ Ice + ✹ Fire | SHATTER | **Steam Vent** (Ice) · slows 40% · freezes | **Frostfire Brazier** (Fire) · burns 35%/s |
| ❄ Ice + ◒ Earth | PERMAFROST | **Permafrost Spire** (Ice) · slows 40% · freezes | **Glacier Ram** (Earth) · shreds armour · stuns |
| ❄ Ice + ⌁ Tech | CRYO ROUND | **Cryo Turret** (Ice) · slows 40% · freezes | **Icebreaker Rail** (Tech) · pierces · +40% leader |
| ❄ Ice + ◇ Crystal | DIAMOND DUST | **Rime Prism** (Ice) · slows 40% · freezes | **Frost Geode** (Crystal) · 25% true · 4th 2× |
| ❄ Ice + ☣ Poison | CRYOTOXIN | **Cold Venom Well** (Ice) · slows 40% · freezes | **Frostbite Spitter** (Poison) · heavy venom |
| ❄ Ice + ⬟ Stone | GLACIER | **Hailstone Keep** (Ice) · slows 40% · freezes | **Avalanche Maul** (Stone) · 30% crit 2.3× |
| ❄ Ice + ϟ Electricity | SUPERCONDUCT | **Freezing Coil** (Ice) · slows 40% · freezes | **Hailstorm Conductor** (Electricity) · full arcs · 4th 2× |
| ❄ Ice + ◉ Gravity | FLASH FREEZE | **Glacial Well** (Gravity) · slams · shoves back | **Black Ice Lance** (Ice) · chills · +80% vs slowed |
| ❄ Ice + ⌖ Beam | FROST LENS | **Frostlight Pylon** (Ice) · slows 40% · freezes | **Cryo Laser** (Beam) · ramps to +60% |
| ❄ Ice + 刃 Ninja | COLD STEEL | **Snowblind Dojo** (Ice) · slows 40% · freezes | **Icicle Blade** (Ninja) · 35% crit · executes |
| ❄ Ice + 〰 Wind | BLIZZARD | **Blizzard Spire** (Ice) · slows 40% · freezes | **Sleet Razor** (Wind) · +80% vs air |
| ❄ Ice + 💧 Water | ICE SHEET | **Ice Floe** (Ice) · slows 40% · freezes | **Hail Torrent** (Water) · bounces · 25% crit |
| ❄ Ice + ✧ Chaos | RIFT FROST | **Fractured Frost** (Ice) · slows 40% · freezes | **Rime Rift** (Chaos) · +40% true damage |
| ❄ Ice + ◆ Gem | ICE DIAMOND | **Frozen Sapphire** (Ice) · slows 40% · freezes | **Diamond Dust** (Gem) · 30% double |
| ❄ Ice + ☾ Dark | DEATH CHILL | **Winter Night** (Ice) · slows 40% · freezes | **Frost Reaper** (Dark) · +60% wounded · executes |
| ❄ Ice + ☀ Light | SNOWBLIND | **Snowglare Beacon** (Ice) · slows 40% · freezes | **Parhelion Lance** (Light) · +60% vs fresh |
| ❄ Ice + 🏀 Sports | SLAPSHOT | **Hockey Rink** (Ice) · slows 40% · freezes | **Slapshot Cannon** (Sports) · hot streak +60% |
| ✹ Fire + ◒ Earth | MAGMA | **Magma Bog** (Earth) · roots every 3rd | **Volcano** (Fire) · burns 35%/s |
| ✹ Fire + ⌁ Tech | THERMITE | **Thermite Snare** (Tech) · roots 3 every 3rd | **Flamethrower Rig** (Fire) · burns 35%/s |
| ✹ Fire + ◇ Crystal | SUPERNOVA | **Heat Mirage Prism** (Crystal) · slows 30% · exposes | **Molten Glass Kiln** (Fire) · burns 35%/s |
| ✹ Fire + ☣ Poison | IGNITE | **Choking Smoke** (Poison) · slows 35% · venom | **Toxic Inferno** (Fire) · burns 35%/s |
| ✹ Fire + ⬟ Stone | SLAG | **Lava Crust** (Stone) · slows · 25% petrify | **Magma Hammer** (Fire) · burns 35%/s |
| ✹ Fire + ϟ Electricity | OVERLOAD | **Plasma Net** (Electricity) · arcs · 35% stun | **Plasma Torch** (Fire) · burns 35%/s |
| ✹ Fire + ◉ Gravity | METEOR | **Star Core** (Gravity) · slams · shoves back | **Meteor Forge** (Fire) · burns 35%/s |
| ✹ Fire + ⌖ Beam | SOLAR FLARE | **Heat Haze Lens** (Beam) · line slows 25% | **Solar Burner** (Fire) · burns 35%/s |
| ✹ Fire + 刃 Ninja | BLAZING CUT | **Smoke Bomb Den** (Fire) · smoke slows · blinds | **Flame Katana** (Ninja) · 35% crit · executes |
| ✹ Fire + 〰 Wind | FIRESTORM | **Wildfire Gust** (Wind) · slows · blows back | **Fire Tornado** (Fire) · burns 35%/s |
| ✹ Fire + 💧 Water | SCALD | **Steam Geyser** (Water) · soaks 30% · washes back | **Boiling Kettle** (Fire) · burns 35%/s |
| ✹ Fire + ✧ Chaos | HELLFIRE | **Warpflame Snare** (Chaos) · confuses · stuns 30% | **Chaos Pyre** (Fire) · burns 35%/s |
| ✹ Fire + ◆ Gem | RUBY FLARE | **Smoldering Facet** (Gem) · slows · 25% stun | **Ruby Furnace** (Fire) · burns 35%/s |
| ✹ Fire + ☾ Dark | SOULFIRE | **Ashen Dread** (Dark) · dread slows wounded | **Hellfire Brand** (Fire) · burns 35%/s |
| ✹ Fire + ☀ Light | SUNFIRE | **Blinding Flare** (Light) · dazzles fresh creeps | **Sunfire Crown** (Fire) · burns 35%/s |
| ✹ Fire + 🏀 Sports | HEATER | **Fire Drill** (Sports) · kicks back · strikes | **Fireball Pitcher** (Fire) · burns 35%/s |
| ◒ Earth + ⌁ Tech | DEMOLITION | **Tremor Mine** (Earth) · roots every 3rd | **Drill Rig** (Tech) · pierces · +40% leader |
| ◒ Earth + ◇ Crystal | GEODE | **Geode Trap** (Earth) · roots every 3rd | **Quartz Quake** (Crystal) · 25% true · 4th 2× |
| ◒ Earth + ☣ Poison | ROT | **Tar Pit** (Earth) · roots every 3rd | **Rot Garden** (Poison) · heavy venom |
| ◒ Earth + ⬟ Stone | AVALANCHE | **Landslide** (Earth) · roots every 3rd | **Bedrock Crusher** (Stone) · 30% crit 2.3× |
| ◒ Earth + ϟ Electricity | EARTHING | **Grounding Rod** (Earth) · roots every 3rd | **Seismic Coil** (Electricity) · full arcs · 4th 2× |
| ◒ Earth + ◉ Gravity | QUAKE | **Sinkhole** (Gravity) · slams · shoves back | **Tectonic Fist** (Earth) · shreds armour · stuns |
| ◒ Earth + ⌖ Beam | GLASSING | **Root Lantern** (Earth) · roots every 3rd | **Core Drill Laser** (Beam) · ramps to +60% |
| ◒ Earth + 刃 Ninja | ROOTCUT | **Bamboo Snare** (Earth) · roots every 3rd | **Stonefist Monk** (Ninja) · 35% crit · executes |
| ◒ Earth + 〰 Wind | SANDSTORM | **Dust Devil** (Wind) · slows · blows back | **Sandblaster** (Earth) · shreds armour · stuns |
| ◒ Earth + 💧 Water | MUDSLIDE | **Mudslide** (Water) · soaks 30% · washes back | **Riverbed Ram** (Earth) · shreds armour · stuns |
| ◒ Earth + ✧ Chaos | FAULT LINE | **Fault Line** (Earth) · roots every 3rd | **Rift Quake** (Chaos) · +40% true damage |
| ◒ Earth + ◆ Gem | MOTHERLODE | **Crystal Cavern** (Earth) · roots every 3rd | **Gemstone Avalanche** (Gem) · 30% double |
| ◒ Earth + ☾ Dark | BURIAL | **Grasping Grave** (Earth) · roots every 3rd | **Barrow Reaper** (Dark) · +60% wounded · executes |
| ◒ Earth + ☀ Light | SUNBAKE | **Sunbaked Clay** (Earth) · roots every 3rd | **Dawnbreaker Hammer** (Light) · +60% vs fresh |
| ◒ Earth + 🏀 Sports | GROUND BALL | **Sand Trap** (Earth) · roots every 3rd | **Rock Bowler** (Sports) · hot streak +60% |
| ⌁ Tech + ◇ Crystal | OVERCLOCK | **Refractor Grid** (Crystal) · slows 30% · exposes | **Prism Rail** (Tech) · pierces · +40% leader |
| ⌁ Tech + ☣ Poison | NEUROTOXIN | **Gas Canister** (Poison) · slows 35% · venom | **Venom Dart Launcher** (Tech) · pierces · +40% leader |
| ⌁ Tech + ⬟ Stone | WEAK POINT | **Pneumatic Clamp** (Tech) · roots 3 every 3rd | **Wrecking Ball** (Stone) · 30% crit 2.3× |
| ⌁ Tech + ϟ Electricity | EMP | **Taser Grid** (Electricity) · arcs · 35% stun | **Railgun** (Tech) · pierces · +40% leader |
| ⌁ Tech + ◉ Gravity | TRACTOR | **Tractor Beam** (Gravity) · slams · shoves back | **Mass Driver** (Tech) · pierces · +40% leader |
| ⌁ Tech + ⌖ Beam | LOCK-ON | **Laser Fence** (Tech) · roots 3 every 3rd | **Orbital Laser** (Beam) · ramps to +60% |
| ⌁ Tech + 刃 Ninja | MARKED | **Grapple Launcher** (Tech) · roots 3 every 3rd | **Cyber Ronin** (Ninja) · 35% crit · executes |
| ⌁ Tech + 〰 Wind | SLIPSTREAM | **Turbine Fan** (Wind) · slows · blows back | **Jet Cannon** (Tech) · pierces · +40% leader |
| ⌁ Tech + 💧 Water | SHORT CIRCUIT | **Water Cannon** (Water) · soaks 30% · washes back | **Torpedo Bay** (Tech) · pierces · +40% leader |
| ⌁ Tech + ✧ Chaos | GLITCH | **Glitch Trap** (Tech) · roots 3 every 3rd | **Antimatter Gun** (Chaos) · +40% true damage |
| ⌁ Tech + ◆ Gem | LASER CUT | **Stasis Sapphire** (Gem) · slows · 25% stun | **Diamond Drill** (Tech) · pierces · +40% leader |
| ⌁ Tech + ☾ Dark | BLACKOUT | **Blackout Jammer** (Tech) · roots 3 every 3rd | **Night Sniper** (Dark) · +60% wounded · executes |
| ⌁ Tech + ☀ Light | FLASHBANG | **Flashbang Mortar** (Tech) · roots 3 every 3rd | **Solar Cannon** (Light) · +60% vs fresh |
| ⌁ Tech + 🏀 Sports | INSTANT REPLAY | **Tennis Ball Machine** (Sports) · kicks back · strikes | **Pitching Cannon** (Tech) · pierces · +40% leader |
| ◇ Crystal + ☣ Poison | TOXIC BLOOM | **Toxic Geode** (Poison) · slows 35% · venom | **Venom Prism** (Crystal) · 25% true · 4th 2× |
| ◇ Crystal + ⬟ Stone | CRYSTALLIZE | **Petrified Lattice** (Crystal) · slows 30% · exposes | **Diamond Hammer** (Stone) · 30% crit 2.3× |
| ◇ Crystal + ϟ Electricity | AMPLIFY | **Quartz Oscillator** (Electricity) · arcs · 35% stun | **Lightning Prism** (Crystal) · 25% true · 4th 2× |
| ◇ Crystal + ◉ Gravity | COLLAPSE | **Crystal Singularity** (Gravity) · slams · shoves back | **Neutron Shard** (Crystal) · 25% true · 4th 2× |
| ◇ Crystal + ⌖ Beam | PRISM | **Refraction Web** (Crystal) · slows 30% · exposes | **Prism Laser** (Beam) · ramps to +60% |
| ◇ Crystal + 刃 Ninja | RESONANCE | **Mirror Dojo** (Crystal) · slows 30% · exposes | **Glass Blade** (Ninja) · 35% crit · executes |
| ◇ Crystal + 〰 Wind | SHARD STORM | **Chime Spire** (Wind) · slows · blows back | **Shard Storm** (Crystal) · 25% true · 4th 2× |
| ◇ Crystal + 💧 Water | AQUAMARINE | **Crystal Spring** (Water) · soaks 30% · washes back | **Hydro Prism** (Crystal) · 25% true · 4th 2× |
| ◇ Crystal + ✧ Chaos | PARADOX | **Broken Mirror** (Crystal) · slows 30% · exposes | **Void Crystal** (Chaos) · +40% true damage |
| ◇ Crystal + ◆ Gem | BRILLIANCE | **Faceted Snare** (Gem) · slows · 25% stun | **Gem Lattice** (Crystal) · 25% true · 4th 2× |
| ◇ Crystal + ☾ Dark | OBSIDIAN | **Obsidian Mirror** (Crystal) · slows 30% · exposes | **Shadow Shard** (Dark) · +60% wounded · executes |
| ◇ Crystal + ☀ Light | HALO | **Kaleidoscope** (Crystal) · slows 30% · exposes | **Sunstone Prism** (Light) · +60% vs fresh |
| ◇ Crystal + 🏀 Sports | TROPHY | **Glass Court** (Sports) · kicks back · strikes | **Trophy Cannon** (Crystal) · 25% true · 4th 2× |
| ☣ Poison + ⬟ Stone | CORRODE | **Sulfur Pit** (Poison) · slows 35% · venom | **Acid Boulder** (Stone) · 30% crit 2.3× |
| ☣ Poison + ϟ Electricity | TOXIC SHOCK | **Galvanic Sludge** (Poison) · slows 35% · venom | **Toxic Coil** (Electricity) · full arcs · 4th 2× |
| ☣ Poison + ◉ Gravity | TOXIC WELL | **Plague Vortex** (Gravity) · slams · shoves back | **Crushing Miasma** (Poison) · heavy venom |
| ☣ Poison + ⌖ Beam | RADIATION | **Sickly Glow** (Poison) · slows 35% · venom | **Radiation Ray** (Beam) · ramps to +60% |
| ☣ Poison + 刃 Ninja | VENOM BLADE | **Blowgun Nest** (Poison) · slows 35% · venom | **Venom Fang** (Ninja) · 35% crit · executes |
| ☣ Poison + 〰 Wind | MIASMA | **Spore Cloud** (Wind) · slows · blows back | **Toxic Gust** (Poison) · heavy venom |
| ☣ Poison + 💧 Water | BLACKWATER | **Swamp** (Water) · soaks 30% · washes back | **Acid Rain** (Poison) · heavy venom |
| ☣ Poison + ✧ Chaos | CORRUPTION | **Mutagen Vat** (Poison) · slows 35% · venom | **Entropy Spore** (Chaos) · +40% true damage |
| ☣ Poison + ◆ Gem | TAINTED JEWEL | **Jade Snare** (Gem) · slows · 25% stun | **Poisoned Emerald** (Poison) · heavy venom |
| ☣ Poison + ☾ Dark | PLAGUE | **Nightshade** (Poison) · slows 35% · venom | **Plague Reaper** (Dark) · +60% wounded · executes |
| ☣ Poison + ☀ Light | PURIFY | **Fever Lamp** (Poison) · slows 35% · venom | **Purifier** (Light) · +60% vs fresh |
| ☣ Poison + 🏀 Sports | DIRTY PLAY | **Dirty Tackle** (Sports) · kicks back · strikes | **Spitball Pitcher** (Poison) · heavy venom |
| ⬟ Stone + ϟ Electricity | PIEZO | **Lodestone Coil** (Electricity) · arcs · 35% stun | **Thunderstone** (Stone) · 30% crit 2.3× |
| ⬟ Stone + ◉ Gravity | CRUSH | **Gravestone Anchor** (Gravity) · slams · shoves back | **Asteroid Slinger** (Stone) · 30% crit 2.3× |
| ⬟ Stone + ⌖ Beam | PETRIFY | **Petrifying Gaze** (Beam) · line slows 25% | **Sunstone Crusher** (Stone) · 30% crit 2.3× |
| ⬟ Stone + 刃 Ninja | BONEBREAK | **Stone Garden** (Stone) · slows · 25% petrify | **Rock Fist** (Ninja) · 35% crit · executes |
| ⬟ Stone + 〰 Wind | SHRAPNEL | **Sandstorm** (Wind) · slows · blows back | **Gravel Cyclone** (Stone) · 30% crit 2.3× |
| ⬟ Stone + 💧 Water | EROSION | **Rapids** (Water) · soaks 30% · washes back | **Riverstone Sling** (Stone) · 30% crit 2.3× |
| ⬟ Stone + ✧ Chaos | SHATTERPOINT | **Cursed Statue** (Stone) · slows · 25% petrify | **Shattered Rune** (Chaos) · +40% true damage |
| ⬟ Stone + ◆ Gem | CUT STONE | **Amethyst Ward** (Gem) · slows · 25% stun | **Gemstone Crusher** (Stone) · 30% crit 2.3× |
| ⬟ Stone + ☾ Dark | TOMBSTONE | **Gargoyle** (Stone) · slows · 25% petrify | **Tombstone** (Dark) · +60% wounded · executes |
| ⬟ Stone + ☀ Light | SUNSTONE | **Sunlit Obelisk** (Light) · dazzles fresh creeps | **Solar Monolith** (Stone) · 30% crit 2.3× |
| ⬟ Stone + 🏀 Sports | HARDBALL | **Curling Sheet** (Sports) · kicks back · strikes | **Shot Put** (Stone) · 30% crit 2.3× |
| ϟ Electricity + ◉ Gravity | RAILGUN | **Magnetar** (Gravity) · slams · shoves back | **Railstorm** (Electricity) · full arcs · 4th 2× |
| ϟ Electricity + ⌖ Beam | PLASMA | **Tesla Lamp** (Electricity) · arcs · 35% stun | **Arc Laser** (Beam) · ramps to +60% |
| ϟ Electricity + 刃 Ninja | THUNDERCUT | **Shock Dojo** (Electricity) · arcs · 35% stun | **Thunder Blade** (Ninja) · 35% crit · executes |
| ϟ Electricity + 〰 Wind | STORM | **Thunderhead** (Wind) · slows · blows back | **Storm Front** (Electricity) · full arcs · 4th 2× |
| ϟ Electricity + 💧 Water | ELECTROCUTE | **Shock Tide** (Water) · soaks 30% · washes back | **Electric Eel** (Electricity) · full arcs · 4th 2× |
| ϟ Electricity + ✧ Chaos | ENTROPY | **Overload Field** (Electricity) · arcs · 35% stun | **Chaos Lightning** (Chaos) · +40% true damage |
| ϟ Electricity + ◆ Gem | QUARTZ CHARGE | **Piezo Crystal** (Gem) · slows · 25% stun | **Topaz Tesla** (Electricity) · full arcs · 4th 2× |
| ϟ Electricity + ☾ Dark | BLACK BOLT | **Blackout** (Electricity) · arcs · 35% stun | **Black Lightning** (Dark) · +60% wounded · executes |
| ϟ Electricity + ☀ Light | RADIANT ARC | **Strobe** (Electricity) · arcs · 35% stun | **Sunbolt** (Light) · +60% vs fresh |
| ϟ Electricity + 🏀 Sports | BUZZER BEATER | **Buzzer** (Sports) · kicks back · strikes | **Power Serve** (Electricity) · full arcs · 4th 2× |
| ◉ Gravity + ⌖ Beam | LENSING | **Event Lens** (Gravity) · slams · shoves back | **Lensing Ray** (Beam) · ramps to +60% |
| ◉ Gravity + 刃 Ninja | EXECUTE | **Weighted Chains** (Gravity) · slams · shoves back | **Falling Star Kick** (Ninja) · 35% crit · executes |
| ◉ Gravity + 〰 Wind | CYCLONE | **Cyclone Core** (Gravity) · slams · shoves back | **Pressure Front** (Wind) · +80% vs air |
| ◉ Gravity + 💧 Water | MAELSTROM | **Maelstrom** (Gravity) · slams · shoves back | **Tidal Force** (Water) · bounces · 25% crit |
| ◉ Gravity + ✧ Chaos | SINGULARITY | **Void Anchor** (Gravity) · slams · shoves back | **Singularity Shard** (Chaos) · +40% true damage |
| ◉ Gravity + ◆ Gem | GEM PRESS | **Dense Diamond** (Gravity) · slams · shoves back | **Neutron Gem** (Gem) · 30% double |
| ◉ Gravity + ☾ Dark | GRAVE PULL | **Abyss** (Gravity) · slams · shoves back | **Event Reaper** (Dark) · +60% wounded · executes |
| ◉ Gravity + ☀ Light | STARFALL | **Lens of Dawn** (Gravity) · slams · shoves back | **Supernova** (Light) · +60% vs fresh |
| ◉ Gravity + 🏀 Sports | SLAM DUNK | **Zero-G Court** (Gravity) · slams · shoves back | **Moonshot** (Sports) · hot streak +60% |
| ⌖ Beam + 刃 Ninja | SUNDER | **Laser Tripwire** (Beam) · line slows 25% | **Photon Blade** (Ninja) · 35% crit · executes |
| ⌖ Beam + 〰 Wind | MIRAGE | **Mirage Wind** (Wind) · slows · blows back | **Sunwind Ray** (Beam) · ramps to +60% |
| ⌖ Beam + 💧 Water | RAINBOW | **Rainbow Mist** (Water) · soaks 30% · washes back | **Refraction Jet** (Beam) · ramps to +60% |
| ⌖ Beam + ✧ Chaos | FRACTAL BEAM | **Scrambler Ray** (Beam) · line slows 25% | **Disintegrator** (Chaos) · +40% true damage |
| ⌖ Beam + ◆ Gem | REFRACTION | **Spotlight Sapphire** (Gem) · slows · 25% stun | **Gem Laser** (Beam) · ramps to +60% |
| ⌖ Beam + ☾ Dark | SHADOWCAST | **Shadow Lamp** (Beam) · line slows 25% | **Night Ray** (Dark) · +60% wounded · executes |
| ⌖ Beam + ☀ Light | SOLAR LANCE | **Lighthouse** (Light) · dazzles fresh creeps | **Sunbeam Lance** (Beam) · ramps to +60% |
| ⌖ Beam + 🏀 Sports | STADIUM LIGHTS | **Laser Tag Arena** (Sports) · kicks back · strikes | **Laser Pitch** (Beam) · ramps to +60% |
| 刃 Ninja + 〰 Wind | WIND SLASH | **Wind Walker Shrine** (Wind) · slows · blows back | **Gale Blade** (Ninja) · 35% crit · executes |
| 刃 Ninja + 💧 Water | TIDECUT | **Riptide Dojo** (Water) · soaks 30% · washes back | **Rain Blade** (Ninja) · 35% crit · executes |
| 刃 Ninja + ✧ Chaos | RIFT STRIKE | **Shadow Clone Rift** (Chaos) · confuses · stuns 30% | **Chaos Blade** (Ninja) · 35% crit · executes |
| 刃 Ninja + ◆ Gem | FACET EDGE | **Jade Dojo** (Gem) · slows · 25% stun | **Diamond Edge** (Ninja) · 35% crit · executes |
| 刃 Ninja + ☾ Dark | ASSASSINATE | **Night Terror** (Dark) · dread slows wounded | **Assassin's Shade** (Ninja) · 35% crit · executes |
| 刃 Ninja + ☀ Light | DAWN STRIKE | **Dazzling Dojo** (Light) · dazzles fresh creeps | **Dawn Blade** (Ninja) · 35% crit · executes |
| 刃 Ninja + 🏀 Sports | TRICK SHOT | **Dodgeball Dojo** (Sports) · kicks back · strikes | **Karate Kick** (Ninja) · 35% crit · executes |
| 〰 Wind + 💧 Water | TYPHOON | **Monsoon** (Water) · soaks 30% · washes back | **Squall** (Wind) · +80% vs air |
| 〰 Wind + ✧ Chaos | WARP GALE | **Chaos Cyclone** (Wind) · slows · blows back | **Warp Gust** (Chaos) · +40% true damage |
| 〰 Wind + ◆ Gem | GLITTERSTORM | **Wind Chimes** (Wind) · slows · blows back | **Gem Sling** (Gem) · 30% double |
| 〰 Wind + ☾ Dark | HOWLING DARK | **Howling Night** (Wind) · slows · blows back | **Banshee** (Dark) · +60% wounded · executes |
| 〰 Wind + ☀ Light | SOLAR WIND | **Solar Sail** (Wind) · slows · blows back | **Dawn Gust** (Light) · +60% vs fresh |
| 〰 Wind + 🏀 Sports | CURVEBALL | **Kite Field** (Wind) · slows · blows back | **Curveball Ace** (Sports) · hot streak +60% |
| 💧 Water + ✧ Chaos | ACID RAIN | **Whirlpool Rift** (Water) · soaks 30% · washes back | **Black Tide** (Chaos) · +40% true damage |
| 💧 Water + ◆ Gem | PEARL | **Pearl Lagoon** (Water) · soaks 30% · washes back | **Aquamarine** (Gem) · 30% double |
| 💧 Water + ☾ Dark | BLACK TIDE | **Drowned Depths** (Water) · soaks 30% · washes back | **Kraken** (Dark) · +60% wounded · executes |
| 💧 Water + ☀ Light | SUNSHOWER | **Rainbow Falls** (Water) · soaks 30% · washes back | **Sunlit Wave** (Light) · +60% vs fresh |
| 💧 Water + 🏀 Sports | SPLASH ZONE | **Wave Pool** (Water) · soaks 30% · washes back | **Water Polo** (Sports) · passes to 3 · soaks |
| ✧ Chaos + ◆ Gem | FLAWED FACET | **Cursed Gem** (Gem) · slows · 25% stun | **Shattered Opal** (Chaos) · +40% true damage |
| ✧ Chaos + ☾ Dark | VOID | **Nightmare** (Dark) · dread slows wounded | **Void Reaper** (Chaos) · +40% true damage |
| ✧ Chaos + ☀ Light | ECLIPSE | **Eclipse Lamp** (Light) · dazzles fresh creeps | **Corrupted Sun** (Chaos) · +40% true damage |
| ✧ Chaos + 🏀 Sports | WILD PITCH | **Wild Pitch Mound** (Sports) · kicks back · strikes | **Knuckleball** (Chaos) · +40% true damage |
| ◆ Gem + ☾ Dark | BLOODSTONE | **Onyx Ward** (Gem) · slows · 25% stun | **Black Diamond** (Dark) · +60% wounded · executes |
| ◆ Gem + ☀ Light | PRISMATIC | **Prism Crown** (Gem) · slows · 25% stun | **Radiant Cut** (Light) · +60% vs fresh |
| ◆ Gem + 🏀 Sports | GOLD MEDAL | **Diamond Field** (Gem) · slows · 25% stun | **Championship Ring** (Sports) · hot streak +60% |
| ☾ Dark + ☀ Light | TWILIGHT | **Twilight Lantern** (Light) · dazzles fresh creeps | **Eclipse Blade** (Dark) · +60% wounded · executes |
| ☾ Dark + 🏀 Sports | RED CARD | **Night Game** (Sports) · kicks back · strikes | **Sudden Death** (Dark) · +60% wounded · executes |
| ☀ Light + 🏀 Sports | SPOTLIGHT | **Floodlit Field** (Sports) · kicks back · strikes | **Golden Goal** (Light) · +60% vs fresh |

## By element

### ❄ Ice

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Fire | Steam Vent | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Earth | Permafrost Spire | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Tech | Cryo Turret | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Crystal | Rime Prism | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Poison | Cold Venom Well | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Stone | Hailstone Keep | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Electricity | Freezing Coil | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Gravity | Black Ice Lance | damage | 340g | 257 / 1s / 5.5 | chills · +80% vs slowed |
| Beam | Frostlight Pylon | control | 300g | 156 / 1s / 6.5 | slows 40% · freezes |
| Ninja | Snowblind Dojo | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Wind | Blizzard Spire | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Water | Ice Floe | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Chaos | Fractured Frost | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Gem | Frozen Sapphire | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Dark | Winter Night | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Light | Snowglare Beacon | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |
| Sports | Hockey Rink | control | 300g | 156 / 1s / 5.5 | slows 40% · freezes |

### ✹ Fire

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Frostfire Brazier | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Earth | Volcano | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Tech | Flamethrower Rig | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Crystal | Molten Glass Kiln | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Poison | Toxic Inferno | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Stone | Magma Hammer | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Electricity | Plasma Torch | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Gravity | Meteor Forge | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Beam | Solar Burner | damage | 340g | 232 / 0.9s / 6.5 | burns 35%/s |
| Ninja | Smoke Bomb Den | control | 300g | 140 / 0.9s / 5.5 | smoke slows · blinds |
| Wind | Fire Tornado | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Water | Boiling Kettle | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Chaos | Chaos Pyre | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Gem | Ruby Furnace | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Dark | Hellfire Brand | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Light | Sunfire Crown | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |
| Sports | Fireball Pitcher | damage | 340g | 232 / 0.9s / 5.5 | burns 35%/s |

### ◒ Earth

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Glacier Ram | damage | 340g | 340 / 1.2s / 4.2 | shreds armour · stuns |
| Fire | Magma Bog | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Tech | Tremor Mine | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Crystal | Geode Trap | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Poison | Tar Pit | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Stone | Landslide | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Electricity | Grounding Rod | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Gravity | Tectonic Fist | damage | 340g | 340 / 1.2s / 4.2 | shreds armour · stuns |
| Beam | Root Lantern | control | 300g | 187 / 1.2s / 5.2 | roots every 3rd |
| Ninja | Bamboo Snare | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Wind | Sandblaster | damage | 340g | 340 / 1.2s / 4.2 | shreds armour · stuns |
| Water | Riverbed Ram | damage | 340g | 340 / 1.2s / 4.2 | shreds armour · stuns |
| Chaos | Fault Line | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Gem | Crystal Cavern | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Dark | Grasping Grave | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Light | Sunbaked Clay | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |
| Sports | Sand Trap | control | 300g | 206 / 1.2s / 4.2 | roots every 3rd |

### ⌁ Tech

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Icebreaker Rail | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Fire | Thermite Snare | control | 300g | 236 / 1.6s / 9 | roots 3 every 3rd |
| Earth | Drill Rig | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Crystal | Prism Rail | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Poison | Venom Dart Launcher | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Stone | Pneumatic Clamp | control | 300g | 236 / 1.6s / 9 | roots 3 every 3rd |
| Electricity | Railgun | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Gravity | Mass Driver | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Beam | Laser Fence | control | 300g | 236 / 1.6s / 10 | roots 3 every 3rd |
| Ninja | Grapple Launcher | control | 300g | 236 / 1.6s / 9 | roots 3 every 3rd |
| Wind | Jet Cannon | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Water | Torpedo Bay | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Chaos | Glitch Trap | control | 300g | 236 / 1.6s / 9 | roots 3 every 3rd |
| Gem | Diamond Drill | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |
| Dark | Blackout Jammer | control | 300g | 236 / 1.6s / 9 | roots 3 every 3rd |
| Light | Flashbang Mortar | control | 300g | 236 / 1.6s / 9 | roots 3 every 3rd |
| Sports | Pitching Cannon | damage | 340g | 390 / 1.6s / 9 | pierces · +40% leader |

### ◇ Crystal

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Frost Geode | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Fire | Heat Mirage Prism | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Earth | Quartz Quake | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Tech | Refractor Grid | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Poison | Venom Prism | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Stone | Petrified Lattice | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Electricity | Lightning Prism | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Gravity | Neutron Shard | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Beam | Refraction Web | control | 300g | 125 / 0.8s / 6.5 | slows 30% · exposes |
| Ninja | Mirror Dojo | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Wind | Shard Storm | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Water | Hydro Prism | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Chaos | Broken Mirror | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Gem | Gem Lattice | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |
| Dark | Obsidian Mirror | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Light | Kaleidoscope | control | 300g | 125 / 0.8s / 5.5 | slows 30% · exposes |
| Sports | Trophy Cannon | damage | 340g | 206 / 0.8s / 5.5 | 25% true · 4th 2× |

### ☣ Poison

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Frostbite Spitter | damage | 340g | 257 / 1s / 7 | heavy venom |
| Fire | Choking Smoke | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Earth | Rot Garden | damage | 340g | 257 / 1s / 7 | heavy venom |
| Tech | Gas Canister | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Crystal | Toxic Geode | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Stone | Sulfur Pit | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Electricity | Galvanic Sludge | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Gravity | Crushing Miasma | damage | 340g | 257 / 1s / 7 | heavy venom |
| Beam | Sickly Glow | control | 300g | 140 / 1s / 8 | slows 35% · venom |
| Ninja | Blowgun Nest | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Wind | Toxic Gust | damage | 340g | 257 / 1s / 7 | heavy venom |
| Water | Acid Rain | damage | 340g | 257 / 1s / 7 | heavy venom |
| Chaos | Mutagen Vat | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Gem | Poisoned Emerald | damage | 340g | 257 / 1s / 7 | heavy venom |
| Dark | Nightshade | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Light | Fever Lamp | control | 300g | 156 / 1s / 7 | slows 35% · venom |
| Sports | Spitball Pitcher | damage | 340g | 257 / 1s / 7 | heavy venom |

### ⬟ Stone

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Avalanche Maul | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Fire | Lava Crust | control | 300g | 220 / 1s / 4.5 | slows · 25% petrify |
| Earth | Bedrock Crusher | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Tech | Wrecking Ball | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Crystal | Diamond Hammer | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Poison | Acid Boulder | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Electricity | Thunderstone | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Gravity | Asteroid Slinger | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Beam | Sunstone Crusher | damage | 340g | 330 / 1s / 5.5 | 30% crit 2.3× |
| Ninja | Stone Garden | control | 300g | 220 / 1s / 4.5 | slows · 25% petrify |
| Wind | Gravel Cyclone | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Water | Riverstone Sling | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Chaos | Cursed Statue | control | 300g | 220 / 1s / 4.5 | slows · 25% petrify |
| Gem | Gemstone Crusher | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Dark | Gargoyle | control | 300g | 220 / 1s / 4.5 | slows · 25% petrify |
| Light | Solar Monolith | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |
| Sports | Shot Put | damage | 340g | 363 / 1s / 4.5 | 30% crit 2.3× |

### ϟ Electricity

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Hailstorm Conductor | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Fire | Plasma Net | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Earth | Seismic Coil | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Tech | Taser Grid | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Crystal | Quartz Oscillator | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Poison | Toxic Coil | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Stone | Lodestone Coil | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Gravity | Railstorm | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Beam | Tesla Lamp | control | 300g | 109 / 0.7s / 5.8 | arcs · 35% stun |
| Ninja | Shock Dojo | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Wind | Storm Front | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Water | Electric Eel | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Chaos | Overload Field | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Gem | Topaz Tesla | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |
| Dark | Blackout | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Light | Strobe | control | 300g | 109 / 0.7s / 4.8 | arcs · 35% stun |
| Sports | Power Serve | damage | 340g | 180 / 0.7s / 4.8 | full arcs · 4th 2× |

### ◉ Gravity

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Glacial Well | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Fire | Star Core | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Earth | Sinkhole | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Tech | Tractor Beam | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Crystal | Crystal Singularity | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Poison | Plague Vortex | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Stone | Gravestone Anchor | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Electricity | Magnetar | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Beam | Event Lens | control | 300g | 187 / 1.3s / 5 | slams · shoves back |
| Ninja | Weighted Chains | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Wind | Cyclone Core | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Water | Maelstrom | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Chaos | Void Anchor | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Gem | Dense Diamond | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Dark | Abyss | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Light | Lens of Dawn | control | 300g | 206 / 1.3s / 4 | slams · shoves back |
| Sports | Zero-G Court | control | 300g | 206 / 1.3s / 4 | slams · shoves back |

### ⌖ Beam

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Cryo Laser | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Fire | Heat Haze Lens | control | 300g | 74 / 0.5s / 9 | line slows 25% |
| Earth | Core Drill Laser | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Tech | Orbital Laser | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Crystal | Prism Laser | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Poison | Radiation Ray | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Stone | Petrifying Gaze | control | 300g | 74 / 0.5s / 9 | line slows 25% |
| Electricity | Arc Laser | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Gravity | Lensing Ray | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Ninja | Laser Tripwire | control | 300g | 74 / 0.5s / 9 | line slows 25% |
| Wind | Sunwind Ray | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Water | Refraction Jet | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Chaos | Scrambler Ray | control | 300g | 74 / 0.5s / 9 | line slows 25% |
| Gem | Gem Laser | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Dark | Shadow Lamp | control | 300g | 74 / 0.5s / 9 | line slows 25% |
| Light | Sunbeam Lance | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |
| Sports | Laser Pitch | damage | 340g | 122 / 0.5s / 9 | ramps to +60% |

### 刃 Ninja

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Icicle Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Fire | Flame Katana | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Earth | Stonefist Monk | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Tech | Cyber Ronin | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Crystal | Glass Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Poison | Venom Fang | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Stone | Rock Fist | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Electricity | Thunder Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Gravity | Falling Star Kick | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Beam | Photon Blade | damage | 340g | 157 / 0.6s / 3.4 | 35% crit · executes |
| Wind | Gale Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Water | Rain Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Chaos | Chaos Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Gem | Diamond Edge | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Dark | Assassin's Shade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Light | Dawn Blade | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |
| Sports | Karate Kick | damage | 340g | 178 / 0.6s / 2.4 | 35% crit · executes |

### 〰 Wind

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Sleet Razor | damage | 340g | 271 / 1s / 5.5 | +80% vs air |
| Fire | Wildfire Gust | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Earth | Dust Devil | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Tech | Turbine Fan | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Crystal | Chime Spire | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Poison | Spore Cloud | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Stone | Sandstorm | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Electricity | Thunderhead | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Gravity | Pressure Front | damage | 340g | 271 / 1s / 5.5 | +80% vs air |
| Beam | Mirage Wind | control | 300g | 164 / 1s / 6.5 | slows · blows back |
| Ninja | Wind Walker Shrine | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Water | Squall | damage | 340g | 271 / 1s / 5.5 | +80% vs air |
| Chaos | Chaos Cyclone | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Gem | Wind Chimes | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Dark | Howling Night | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Light | Solar Sail | control | 300g | 164 / 1s / 5.5 | slows · blows back |
| Sports | Kite Field | control | 300g | 164 / 1s / 5.5 | slows · blows back |

### 💧 Water

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Hail Torrent | damage | 340g | 264 / 1s / 5 | bounces · 25% crit |
| Fire | Steam Geyser | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Earth | Mudslide | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Tech | Water Cannon | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Crystal | Crystal Spring | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Poison | Swamp | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Stone | Rapids | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Electricity | Shock Tide | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Gravity | Tidal Force | damage | 340g | 264 / 1s / 5 | bounces · 25% crit |
| Beam | Rainbow Mist | control | 300g | 160 / 1s / 6 | soaks 30% · washes back |
| Ninja | Riptide Dojo | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Wind | Monsoon | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Chaos | Whirlpool Rift | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Gem | Pearl Lagoon | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Dark | Drowned Depths | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Light | Rainbow Falls | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |
| Sports | Wave Pool | control | 300g | 160 / 1s / 5 | soaks 30% · washes back |

### ✧ Chaos

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Rime Rift | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Fire | Warpflame Snare | control | 300g | 140 / 0.9s / 5 | confuses · stuns 30% |
| Earth | Rift Quake | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Tech | Antimatter Gun | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Crystal | Void Crystal | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Poison | Entropy Spore | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Stone | Shattered Rune | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Electricity | Chaos Lightning | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Gravity | Singularity Shard | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Beam | Disintegrator | damage | 340g | 232 / 0.9s / 6 | +40% true damage |
| Ninja | Shadow Clone Rift | control | 300g | 140 / 0.9s / 5 | confuses · stuns 30% |
| Wind | Warp Gust | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Water | Black Tide | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Gem | Shattered Opal | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Dark | Void Reaper | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Light | Corrupted Sun | damage | 340g | 232 / 0.9s / 5 | +40% true damage |
| Sports | Knuckleball | damage | 340g | 232 / 0.9s / 5 | +40% true damage |

### ◆ Gem

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Diamond Dust | damage | 340g | 330 / 1s / 5.5 | 30% double |
| Fire | Smoldering Facet | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Earth | Gemstone Avalanche | damage | 340g | 330 / 1s / 5.5 | 30% double |
| Tech | Stasis Sapphire | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Crystal | Faceted Snare | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Poison | Jade Snare | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Stone | Amethyst Ward | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Electricity | Piezo Crystal | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Gravity | Neutron Gem | damage | 340g | 330 / 1s / 5.5 | 30% double |
| Beam | Spotlight Sapphire | control | 300g | 200 / 1s / 6.5 | slows · 25% stun |
| Ninja | Jade Dojo | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Wind | Gem Sling | damage | 340g | 330 / 1s / 5.5 | 30% double |
| Water | Aquamarine | damage | 340g | 330 / 1s / 5.5 | 30% double |
| Chaos | Cursed Gem | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Dark | Onyx Ward | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Light | Prism Crown | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |
| Sports | Diamond Field | control | 300g | 200 / 1s / 5.5 | slows · 25% stun |

### ☾ Dark

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Frost Reaper | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Fire | Ashen Dread | control | 300g | 200 / 1s / 5.5 | dread slows wounded |
| Earth | Barrow Reaper | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Tech | Night Sniper | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Crystal | Shadow Shard | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Poison | Plague Reaper | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Stone | Tombstone | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Electricity | Black Lightning | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Gravity | Event Reaper | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Beam | Night Ray | damage | 340g | 330 / 1s / 6.5 | +60% wounded · executes |
| Ninja | Night Terror | control | 300g | 200 / 1s / 5.5 | dread slows wounded |
| Wind | Banshee | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Water | Kraken | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Chaos | Nightmare | control | 300g | 200 / 1s / 5.5 | dread slows wounded |
| Gem | Black Diamond | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Light | Eclipse Blade | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |
| Sports | Sudden Death | damage | 340g | 330 / 1s / 5.5 | +60% wounded · executes |

### ☀ Light

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Parhelion Lance | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Fire | Blinding Flare | control | 300g | 164 / 1s / 6 | dazzles fresh creeps |
| Earth | Dawnbreaker Hammer | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Tech | Solar Cannon | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Crystal | Sunstone Prism | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Poison | Purifier | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Stone | Sunlit Obelisk | control | 300g | 164 / 1s / 6 | dazzles fresh creeps |
| Electricity | Sunbolt | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Gravity | Supernova | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Beam | Lighthouse | control | 300g | 164 / 1s / 7 | dazzles fresh creeps |
| Ninja | Dazzling Dojo | control | 300g | 164 / 1s / 6 | dazzles fresh creeps |
| Wind | Dawn Gust | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Water | Sunlit Wave | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Chaos | Eclipse Lamp | control | 300g | 164 / 1s / 6 | dazzles fresh creeps |
| Gem | Radiant Cut | damage | 340g | 271 / 1s / 6 | +60% vs fresh |
| Dark | Twilight Lantern | control | 300g | 164 / 1s / 6 | dazzles fresh creeps |
| Sports | Golden Goal | damage | 340g | 271 / 1s / 6 | +60% vs fresh |

### 🏀 Sports

| With | Tower | Role | Cost | Dmg / cd / range | Does |
|---|---|---|---|---|---|
| Ice | Slapshot Cannon | damage | 340g | 238 / 0.9s / 5.5 | hot streak +60% |
| Fire | Fire Drill | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Earth | Rock Bowler | damage | 340g | 238 / 0.9s / 5.5 | hot streak +60% |
| Tech | Tennis Ball Machine | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Crystal | Glass Court | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Poison | Dirty Tackle | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Stone | Curling Sheet | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Electricity | Buzzer | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Gravity | Moonshot | damage | 340g | 238 / 0.9s / 5.5 | hot streak +60% |
| Beam | Laser Tag Arena | control | 300g | 144 / 0.9s / 6.5 | kicks back · strikes |
| Ninja | Dodgeball Dojo | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Wind | Curveball Ace | damage | 340g | 238 / 0.9s / 5.5 | hot streak +60% |
| Water | Water Polo | damage | 320g | 210 / 1.1s / 5.5 | passes to 3 · soaks |
| Chaos | Wild Pitch Mound | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Gem | Championship Ring | damage | 340g | 238 / 0.9s / 5.5 | hot streak +60% |
| Dark | Night Game | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |
| Light | Floodlit Field | control | 300g | 144 / 0.9s / 5.5 | kicks back · strikes |

