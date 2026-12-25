# Rimewall in App Store Connect

Everything to paste, in the order the forms ask for it. Limits checked: name 30, subtitle 30, promo 170, keywords 100 characters.

## App record (Apps > + > New App)
- Platform: iOS. Name: `Rimewall`. Language: English (U.S.). Bundle ID: `com.rimewall.game`. SKU: `rimewall-ios`. Access: Full.

## TestFlight > Test Information
- **Beta app description**: Rimewall is a tower-defense game about building the maze itself. Place towers to bend the path, combine elements for reactions like Shatter, and send creeps at your rival while you hold your own wall. This beta plays fully offline.
- **What to test**: Play your first match without help. Did you understand what to do? Then try Survival, and tell us which element you like least. Please report anything that feels slow, hard to tap or unfair, with your phone model.
- **Privacy policy**: https://gjl15.github.io/rimewall/privacy.html
- **Feedback email and contact**: yours; Apple shows the email to testers.
- **Sign-in required**: No. **Review notes**: No account or network connection is needed. Tap Play to start a match. Earth, Poison and Electricity unlock by playing.

## Store page
- **Subtitle**: `Build the maze. Hold the wall.`
- **Promotional text**: Fire, ice and a maze of your own making. Bend the path, freeze the pack, shatter it, and see how long your wall holds.
- **Keywords**: `tower defense,maze,strategy,td,towers,offline,elements,survival,waves,dragon,ice,fire,creeps,builder`
- **Description**:

  Your towers are the walls.

  In Rimewall every tower you place changes the road your enemies must walk. Build a longer maze and they spend longer under fire. Leave a gap and they will find it.

  SIX ELEMENTS
  Start with Ice, Fire and Beam, then earn Earth, Poison and Electricity. Each has its own towers and its own way of holding a line.

  REACTIONS
  Freeze a creep, then hit it with fire: it shatters. Pair two elements and discover what they do to each other, and the towers only that pair can build.

  FIGHT BACK
  Spend gold on defense, or send creeps at your rival and raise your income. The best players do both.

  SURVIVAL
  No rival, no sends. Just your maze, the waves, and how far you get.

  Plays offline. No ads, no accounts, no tracking.

- **Support URL**: https://gjl15.github.io/rimewall/support.html
- **Marketing URL**: https://gjl15.github.io/rimewall/
- **Category**: Games > Strategy (second: Action). **Price**: Free. **Copyright**: 2026 and the name on the developer account.

## Age rating
- Cartoon or fantasy violence: infrequent or mild. Everything else: none. No gambling, no loot boxes, no web access, no user content, no chat, no ads.

## App privacy
- "Do you or your partners collect data from this app?" **No.**

## Export compliance
- Already answered in the app (`ITSAppUsesNonExemptEncryption` = no).

## Pictures
- Ready in `store/`, numbered in order: iPhone 6.9-inch portrait, 1320 × 2868. Retake them after an art change with `node build-www.js && node shots/shoot.js` (staged matches, real game screens). Apple scales them for smaller phones. The film ad is not allowed as the App Preview video, which must be footage of the app itself.
