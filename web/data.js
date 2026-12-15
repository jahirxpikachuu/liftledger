// Warm-up and stretch moves: key -> [name, default reps, gif path, page slug, what it works, cue]
window.W = {
  bike: ["Easy bike or rower", "3–5 min, easy", "2021/06/Bike.gif", "bike", "Whole body: raises heart rate and muscle temperature", "Easy enough to talk (about 3/10 effort). Rowing also warms the back and grip."],
  cat: ["Cat-cow", "1 × 8 slow", "2021/02/cat-cow.gif", "cat-cow-pose", "Spine and lower back mobility", "On all fours, slowly round then arch your back."],
  tsp: ["T-spine rotation", "6 each side", "2022/08/Kneeling-T-spine-Rotation.gif", "kneeling-t-spine-rotation", "Upper back rotation", "Hand behind head, turn the elbow up toward the ceiling. Move from the upper back."],
  wrist: ["Wrist rotations", "10 each direction", "2025/07/wrist-rotations.gif", "wrist-rotations", "Wrists and forearms", "Slow full circles. Gets wrists and elbows ready for curls and pushdowns."],
  pend: ["Pendulum swings", "30 sec each direction", "2023/02/pendulum.gif", "shoulder-pendulum", "Shoulder joint mobility", "Lean on a bench, let the arm hang loose, sway your body so it circles."],
  wall: ["Wall slides", "1 × 10", "2021/02/wall-slide.gif", "wall-slides", "Serratus anterior, lower trapezius, rotator cuff", "Slide up only as far as feels comfortable."],
  bpa: ["Band pull-aparts", "2 × 15", "2021/06/Band-pull-apart.gif", "band-pull-apart", "Rear deltoids, rhomboids, middle trapezius", "Arms straight, squeeze shoulder blades together."],
  ber: ["Band external rotation", "2 × 15", "2023/06/Banded-Shoulder-External-Rotation.gif", "banded-shoulder-external-rotation", "Infraspinatus, teres minor, rear deltoid", "Elbow glued to your side, bent 90°. Rotate outward slowly."],
  lsf: ["Leg swings, front to back", "10 each leg", "2025/07/Leg-Swings-Front-to-Back.gif", "leg-swings-front-to-back", "Hip flexors, hamstrings, glutes", "Hold a rack for balance. Swing a little higher each rep."],
  lsl: ["Leg swings, side to side", "10 each leg", "2023/06/Lateral-Leg-Swings.gif", "lateral-leg-swings", "Inner and outer hips", "Swing across your body and back out."],
  bws: ["Bodyweight squat", "1 × 10", "2021/05/bodyweight-squat-full-version.gif", "bodyweight-squat", "Quads, glutes, knees, ankles", "Slow, as deep as comfortable. Knees follow your toes."],
  ank: ["Ankle rocks", "10 each side", "2022/02/Standing-Dorsiflexion.gif", "standing-dorsiflexion", "Ankles, calves", "Push the knee forward over the toes, heel stays down. Helps squat depth."],
  gb: ["Glute bridge", "1 × 12", "2021/02/Glute-Bridge-.gif", "glute-bridge", "Glutes, hamstrings", "Squeeze your glutes at the top for 1 second."],
  hinge: ["Hip hinge, no weight", "1 × 10", "2021/02/Barbell-Good-Morning.gif", "good-morning", "Hamstrings, glutes, lower back", "Animation shows a bar: do it with hands on hips and no weight. Push hips back, back flat."],
  walk: ["Easy walk or bike", "2–3 min", "2021/06/Bike.gif", "bike", "Lets heart rate come down", "Optional. Skip it if you are short on time."],
  lat: ["Lat stretch on the wall", "30 sec each side", "2026/01/Unilateral-Lat-Stretch-on-the-Wall.gif", "unilateral-lat-stretch-on-the-wall", "Stretches lats", "Hand on the wall, sink your hips back."],
  door: ["Doorway chest stretch", "30 sec each side", "2021/01/Doorway-chest-and-sshoulder-stretch.gif", "doorway-pec-and-shoulder-stretch", "Stretches pectorals, front deltoid", "Elbow below shoulder height, step through slowly."],
  xb: ["Cross-body stretch", "30 sec each side", "2021/04/Across-Chest-Shoulder-Stretch.gif", "across-chest-shoulder-stretch", "Stretches rear deltoid", "Gentle pull, no pain."],
  quad: ["Standing quad stretch", "30 sec each leg", "2021/08/Standing-Quadriceps-Stretch.gif", "standing-quadriceps-stretch", "Stretches quads", "Knees together, squeeze the glute of the stretching leg."],
  ham: ["Standing hamstring stretch", "30 sec each leg", "2021/05/Standing-Hamstring-Stretch.gif", "standing-hamstring-stretch", "Stretches hamstrings", "Heel forward, hinge at the hips with a flat back."],
  hf: ["Kneeling hip flexor stretch", "30 sec each side", "2021/08/Kneeling-Hip-Flexor-Stretch.gif", "kneeling-hip-flexor-stretch", "Stretches hip flexors", "Tuck your hips under, squeeze the back glute, shift forward slightly."],
  calf: ["Wall calf stretch", "30 sec each leg", "2022/02/Standing-Wall-Calf-Stretch.gif", "standing-wall-calf-stretch", "Stretches calves", "Back heel stays on the floor, back knee straight."],
  wfs: ["Wrist flexor stretch", "30 sec each arm", "2023/03/Wrist-Stretch.gif", "wrist-stretch", "Stretches forearm flexors", "Arm straight, palm up, gently pull the fingers back."],
  wes: ["Wrist extensor stretch", "30 sec each arm", "2023/03/reverse-Wrist-Stretch.gif", "reverse-wrist-stretch", "Stretches forearm extensors", "Arm straight, gently pull the back of the hand down."]
};

// Warm-up and cool-down blocks shared by the templates
const UPW = { sub: "~8 min, left to right, before your first set", items: [["bike"], ["cat"], ["tsp"], ["pend"], ["wall"], ["bpa", "1 × 15"], ["ber", "1 × 15, light"]] };
const ARMW = { sub: "~6 min, before your first set", items: [["bike"], ["wrist"], ["bpa", "1 × 15"], ["ber", "1 × 15, light"]] };
const LEGW = { sub: "~8 min, left to right, before your first set", items: [["bike"], ["cat"], ["lsf"], ["lsl"], ["bws"], ["ank"], ["gb"]] };
const UPC = { sub: "~4 min, after your last set", items: [["walk"], ["lat"], ["door"], ["xb"]] };
const LOC = { sub: "~6 min, after your last set", items: [["walk"], ["quad"], ["ham"], ["hf"], ["calf"], ["wfs"], ["wes"]] };
const LEGC = { sub: "~5 min, after your last set", items: [["walk"], ["quad"], ["ham"], ["hf"], ["calf"]] };

// e(name, slug, gif, swap, sets, reps, rir, rest, muscles, note, warmSets, region)
const e = (name, slug, gif, swap, sets, reps, rir, rest, muscles, note, warmSets, region) =>
  ({ name, slug, gif, swap, sets, reps, rir, rest, muscles, note: note || "", warmSets: warmSets || 0, region: region || "upper" });
const REST = (id, title, note) => ({ id, title, type: "rest", note });

// Shared exercises
const X = {
  bench: () => e("Bench Press", "bench-press", "2021/02/Barbell-Bench-Press.gif", "Dumbbell Bench Press / Machine Chest Press", 3, "6–10", "1–2", "3m", "Chest, front delts, triceps", "Feet planted, shoulder blades pinned back. Touch the lower chest.", 2),
  incDb: () => e("Incline Dumbbell Press", "incline-dumbbell-press", "2021/02/Incline-Dumbbell-Press.gif", "Incline Machine Press", 3, "8–12", "1–2", "2.5m", "Upper chest, front delts, triceps", "Bench at about 30°. Elbows about 45° from your body.", 1),
  dbOhp: () => e("Dumbbell Shoulder Press", "dumbbell-shoulder-press", "2021/02/Dumbbell-Shoulder-Press.gif", "Machine Shoulder Press", 2, "8–12", "1", "2m", "Front and side delts, triceps"),
  xover: () => e("Cable Crossover", "cable-crossover", "2021/02/Cable-Crossover.gif", "Pec Deck", 2, "10–15", "0–1", "1.5m", "Chest", "Slight bend in the elbows, squeeze the hands together."),
  latRaise: () => e("Dumbbell Lateral Raise", "dumbbell-lateral-raise", "2021/02/Dumbbell-Lateral-Raise.gif", "Cable Lateral Raise", 3, "12–15", "0–1", "1m", "Side delts", "Raise to shoulder height, lead with the elbows."),
  ropePd: () => e("Rope Pushdown", "rope-pushdown", "2021/06/Rope-Pushdown.gif", "V-Bar Pushdown", 3, "10–15", "0–1", "1.5m", "Triceps", "Elbows pinned to your sides. Spread the rope at the bottom."),
  pullUp: () => e("Pull-Up", "pull-up", "2021/02/Pull-up.gif", "Lat Pulldown / Assisted Pull-Up", 3, "6–10", "1–2", "2.5m", "Lats, upper back, biceps", "Leave the weight empty for bodyweight. Chest up, pull your elbows down.", 1),
  bbRow: () => e("Barbell Bent Over Row", "barbell-bent-over-row", "2021/02/Barbell-Bent-Over-Row.gif", "Chest-Supported Row", 3, "6–10", "1–2", "2.5m", "Lats, upper back, rear delts", "Flat back, pull the bar to your lower ribs.", 2),
  pulldown: () => e("Lat Pulldown", "lat-pulldown", "2021/02/Lat-Pulldown.gif", "Pull-Up", 2, "8–12", "1", "2m", "Lats, teres major, biceps", "Pull to the upper chest. Control the way up."),
  cableRow: () => e("Seated Cable Row", "seated-cable-row", "2021/02/Seated-Cable-Row.gif", "Machine Row", 3, "8–12", "1", "2m", "Lats, upper back, rhomboids, biceps", "", 1),
  facePull: () => e("Face Pull", "face-pull", "2021/02/Face-Pull.gif", "Reverse Pec Deck", 2, "12–15", "1", "1.5m", "Rear delts, rhomboids, traps", "Rope at forehead height, pull to your ears, elbows high."),
  bbCurl: () => e("Barbell Curl", "barbell-curl", "2021/02/Barbell-Curl.gif", "EZ-Bar Curl / Dumbbell Curl", 3, "8–12", "0–1", "1.5m", "Biceps", "Elbows still, no swinging."),
  hammer: () => e("Hammer Curl", "hammer-curl", "2021/02/Hammer-Curl.gif", "Rope Cable Hammer Curl", 2, "10–12", "0–1", "1.5m", "Brachialis, brachioradialis, biceps"),
  skull: () => e("Dumbbell Skull Crusher", "dumbbell-skull-crusher", "2021/06/Dumbbell-Skull-Crusher.gif", "Machine Triceps Extension", 2, "8–12", "0–1", "1.5m", "Triceps (long head)", "Lower to your forehead, elbows pointing up."),
  squat: () => e("Barbell Squat", "squat", "2021/02/BARBELL-SQUAT.gif", "Hack Squat / Leg Press", 3, "5–8", "1–2", "3m", "Quads, glutes, adductors", "Brace before each rep. Knees follow your toes.", 2, "legs"),
  rdl: () => e("Romanian Deadlift", "romanian-deadlift", "2021/02/Barbell-Romanian-Deadlift.gif", "Dumbbell Romanian Deadlift", 3, "8–10", "1–2", "2.5m", "Hamstrings, glutes, lower back", "Push your hips back, bar close to the legs, flat back.", 1, "legs"),
  deadlift: () => e("Deadlift", "deadlift", "2021/02/Barbell-Deadlift.gif", "Trap Bar Deadlift", 3, "4–6", "2", "3m", "Hamstrings, glutes, back, grip", "Bar over mid-foot. Push the floor away, keep the bar close.", 2, "legs"),
  legPress: () => e("Leg Press", "leg-press", "2015/11/Leg-Press.gif", "Hack Squat", 2, "10–12", "1", "2m", "Quads, glutes", "", 0, "legs"),
  legCurl: () => e("Leg Curl", "leg-curl", "2021/02/Leg-Curl.gif", "Seated Leg Curl", 2, "10–15", "0–1", "1.5m", "Hamstrings", "", 0, "legs"),
  legExt: () => e("Leg Extension", "leg-extension", "2021/02/LEG-EXTENSION.gif", "Bulgarian Split Squat", 2, "10–15", "0–1", "1.5m", "Quads", "", 0, "legs"),
  lunge: () => e("Dumbbell Walking Lunge", "dumbbell-walking-lunge", "2023/09/dumbbell-lunges.gif", "Bulgarian Split Squat", 2, "10 each leg", "1–2", "2m", "Quads, glutes", "", 0, "legs"),
  calf: () => e("Standing Calf Raise", "standing-calf-raise", "2021/06/Standing-Calf-Raise.gif", "Leg Press Calf Press", 3, "10–15", "0–1", "1m", "Calves", "Pause one second at the bottom.", 0, "legs"),
  seatCalf: () => e("Seated Calf Raise", "lever-seated-calf-raise", "2021/06/Lever-Seated-Calf-Raise.gif", "Standing Calf Raise", 3, "12–15", "0–1", "1m", "Calves (soleus)", "", 0, "legs"),
  cableCrunch: () => e("Kneeling Cable Crunch", "kneeling-cable-crunch", "2021/02/Kneeling-Cable-Crunch.gif", "Crunches", 2, "10–15", "1", "1m", "Abs", "Curl your ribs toward your hips. Hips stay still.", 0, "legs")
};

window.TEMPLATES = [
  { id: "vtaper", name: "4-day V-taper split", blurb: "Chest & back, then arms & legs, twice a week. Arms first on limb days. For lifters with some gym experience.", days: [
    { id: "d1", title: "Day 1: Chest & Back A", type: "upper", warm: UPW, cool: UPC, ex: [
      e("Machine Lat Pulldown (Neutral grip)", "lever-front-pulldown", "2021/05/Front-Pulldown.gif", "Plate-Loaded Pulldown / Assisted Pull-Up", 3, "6–10", "1–2", "2.5–3m", "Lats, teres major, biceps, rear delts", "Pull to the upper chest. Control the way up.", 2),
      e("Incline Neutral-Grip DB Press (30°)", "incline-dumbbel-hammer-press", "2021/06/Incline-Dumbbel-Hammer-Press.gif", "Incline Machine Press / Barbell Floor Press", 2, "6–10", "1–2", "2.5–3m", "Upper chest, front delts, triceps", "Palms face each other, elbows about 45° from your body.", 1),
      e("Chest-Supported Machine Row (Wide)", "seated-row-machine", "2021/02/Seated-Row-Machine.gif", "Chest-Supported T-Bar Row", 2, "8–12", "1", "2–2.5m", "Upper back, rhomboids, rear delts, lats"),
      e("Pec Deck Machine", "pec-deck-fly", "2021/02/Pec-Deck-Fly.gif", "Seated Cable Chest Fly", 2, "8–12", "0–1", "1.5–2m", "Chest, front delts", "Set the seat so the handles are at mid-chest."),
      e("Cable Lateral Raise", "cable-lateral-raise", "2021/07/one-arm-Cable-Lateral-Raise.gif", "Machine / Dumbbell Lateral Raise", 3, "10–15", "0–1", "1–1.5m", "Side delts, supraspinatus", "Raise to shoulder height, arm slightly in front of your body.", 1),
      e("Reverse Pec Deck", "dumbbell-reverse-fly", "2021/02/Dumbbell-Reverse-Fly.gif", "Incline Rear Delt Cable Fly", 2, "10–15", "0–1", "1.5m", "Rear delts, rhomboids, middle traps")
    ]},
    { id: "d2", title: "Day 2: Arms & Legs A", type: "lower", warm: ARMW, cool: LOC,
      legWarm: { sub: "~3 min, right after the warm-up above, before your first set", items: [["lsf"], ["lsl"], ["bws"], ["ank"]] }, ex: [
      e("Machine Preacher Curl", "lever-preacher-curl", "2021/04/Lever-Preacher-Curl.gif", "Dumbbell / EZ-Bar Preacher Curl", 3, "6–10", "0–1", "2m", "Biceps, brachialis", "", 1),
      e("Cable Lying Triceps Extension", "cable-lying-triceps-extension", "2022/02/Cable-Lying-Triceps-Extension.gif", "Dumbbell Skull Crusher / Machine Triceps Extension", 3, "8–12", "0–1", "2m", "Triceps (long head)", "Lie on the bench and lower the handle behind your head.", 1),
      e("Dumbbell Hammer Curl", "hammer-curl", "2021/02/Hammer-Curl.gif", "Rope Cable Hammer Curl", 2, "8–12", "0–1", "1.5m", "Brachialis, brachioradialis, biceps"),
      e("Straight-Bar Cable Pushdown", "v-bar-pushdown", "2022/02/V-bar-Pushdown.gif", "V-Bar Pushdown / Machine Triceps Dip", 2, "8–12", "0–1", "1.5m", "Triceps (lateral and medial heads)"),
      e("Hack Squat", "hack-squats-machine", "2021/02/Sled-Hack-Squat.gif", "45-Degree Leg Press / Pendulum Squat", 3, "6–10", "1–2", "3m", "Quads, glutes, adductors", "", 2, "legs"),
      e("Seated Leg Curl", "seated-leg-curl", "2021/08/Seated-Leg-Curl.gif", "Lying Leg Curl", 2, "8–12", "0–1", "2m", "Hamstrings", "", 1, "legs"),
      e("Standing Calf Raise", "standing-calf-raise", "2021/06/Standing-Calf-Raise.gif", "Leg Press Calf Press", 2, "10–15", "0–1", "1.5m", "Calves", "", 0, "legs"),
      e("Cable Forearm Pushdowns", "dumbbell-wrist-curl", "2021/06/Dumbbell-Wrist-Curl.gif", "Behind-the-Back Barbell Wrist Curl", 3, "12–20", "0–1", "1m", "Forearm flexors", "Animation shows a dumbbell wrist curl: same forearm flexors, different tool.", 0, "legs")
    ]},
    REST("d3", "Day 3: Rest", "Sleep well and eat enough protein. A walk is fine."),
    { id: "d4", title: "Day 4: Chest & Back B", type: "upper", warm: UPW, cool: UPC, ex: [
      e("Seated Cable Row (Neutral/Narrow)", "seated-cable-row", "2021/02/Seated-Cable-Row.gif", "Single-Arm Machine Row", 3, "6–10", "1–2", "2.5–3m", "Lats, upper back, rhomboids, biceps", "", 2),
      e("Machine Chest Press", "chest-press-machine", "2021/02/Chest-Press-Machine.gif", "Barbell / Dumbbell Bench Press", 2, "6–10", "1–2", "2.5–3m", "Chest, front delts, triceps", "", 1),
      e("Machine Lat Pulldown (Neutral)", "v-bar-lat-pulldown", "2021/06/V-bar-Lat-Pulldown.gif", "Machine High Row", 2, "8–12", "1", "2–2.5m", "Lats, teres major, biceps"),
      e("Face Pull (heavy)", "face-pull", "2021/02/Face-Pull.gif", "Lying Cable Reverse Fly", 2, "12–15", "1", "1.5m", "Rear delts, rhomboids, traps, infraspinatus", "Rope at forehead height, pull to your ears, elbows high."),
      e("Pec Deck Machine", "pec-deck-fly", "2021/02/Pec-Deck-Fly.gif", "High-to-Low Cable Fly", 2, "8–12", "0–1", "1.5–2m", "Chest, front delts", "Hands stop level with your body at the stretch."),
      e("Cable Lateral Raise", "cable-lateral-raise", "2021/07/one-arm-Cable-Lateral-Raise.gif", "Machine Lateral Raise", 3, "10–15", "0–1", "1–1.5m", "Side delts, supraspinatus", "Raise to shoulder height, arm slightly in front of your body.", 1)
    ]},
    { id: "d5", title: "Day 5: Arms & Legs B", type: "lower", warm: ARMW, cool: LOC,
      legWarm: { sub: "~3 min, right after the warm-up above, before your first set", items: [["lsf"], ["lsl"], ["gb"], ["hinge"]] }, ex: [
      e("Behind-the-Back Cable Curl", "one-arm-cable-curl", "2021/02/One-Arm-Cable-Curl.gif", "Incline Dumbbell Curl", 3, "8–12", "0–1", "2m", "Biceps (long head)", "Animation shows a front-facing cable curl. Face away from the cable for the behind-the-back version.", 1),
      e("Single-Arm Cable Triceps Pushdown", "one-arm-triceps-pushdown", "2022/11/One-arm-triceps-pushdown.gif", "Rope Pushdown / EZ-Bar Skullcrusher", 3, "8–12", "0–1", "2m", "Triceps", "", 1),
      e("EZ-Bar Curl", "z-bar-curl", "2021/02/Z-Bar-Curl.gif", "Standing DB Curl / Machine Preacher", 2, "8–12", "0–1", "1.5m", "Biceps, brachialis"),
      X.skull(),
      e("Dumbbell Romanian Deadlift", "dumbbell-romanian-deadlift", "2021/02/Dumbbell-Romanian-Deadlift.gif", "Smith RDL / 45-Degree Back Extension", 2, "6–10", "1–2", "3m", "Hamstrings, glutes, lower back", "", 2, "legs"),
      e("Leg Extension", "leg-extension", "2021/02/LEG-EXTENSION.gif", "Bulgarian Split Squat", 3, "8–12", "0–1", "2m", "Quads", "", 1, "legs"),
      e("Standing Calf Raise", "standing-calf-raise", "2021/06/Standing-Calf-Raise.gif", "Seated Calf Raise", 2, "10–15", "0–1", "1.5m", "Calves", "", 0, "legs"),
      e("Single-Arm Reverse DB Wrist Curl", "reverse-wrist-curl", "2021/02/Reverse-Wrist-Curl.gif", "EZ-Bar Reverse Curl", 3, "15–20", "0–1", "1m", "Forearm extensors", "", 0, "legs")
    ]},
    REST("d67", "Days 6 & 7: Rest", "Full rest.")
  ]},
  { id: "ppl", name: "Push / Pull / Legs", blurb: "Three sessions: pushing muscles, pulling muscles, legs. Run it once a week (3 days) or twice (6 days).", days: [
    { id: "p1", title: "Day 1: Push", type: "upper", warm: UPW, cool: UPC, ex: [X.bench(), X.incDb(), X.dbOhp(), X.xover(), X.latRaise(), X.ropePd()] },
    { id: "p2", title: "Day 2: Pull", type: "upper", warm: UPW, cool: UPC, ex: [X.pullUp(), X.bbRow(), X.pulldown(), X.facePull(), X.bbCurl(), X.hammer()] },
    { id: "p3", title: "Day 3: Legs", type: "lower", warm: LEGW, cool: LEGC, ex: [X.squat(), X.rdl(), X.legPress(), X.legCurl(), X.calf()] },
    REST("p4", "Day 4: Rest", "Rest, or start the cycle again tomorrow if you train six days a week.")
  ]},
  { id: "ul", name: "Upper / Lower 4-day", blurb: "Upper body and lower body, each twice a week. A good balance of strength and size.", days: [
    { id: "u1", title: "Day 1: Upper A", type: "upper", warm: UPW, cool: UPC, ex: [X.bench(), X.bbRow(), X.dbOhp(), X.pulldown(), X.bbCurl(), X.ropePd()] },
    { id: "u2", title: "Day 2: Lower A", type: "lower", warm: LEGW, cool: LEGC, ex: [X.squat(), X.rdl(), X.legCurl(), X.calf(), X.cableCrunch()] },
    REST("u3", "Day 3: Rest", "Rest. A walk is fine."),
    { id: "u4", title: "Day 4: Upper B", type: "upper", warm: UPW, cool: UPC, ex: [X.incDb(), X.cableRow(), X.pullUp(), X.latRaise(), X.hammer(), X.skull()] },
    { id: "u5", title: "Day 5: Lower B", type: "lower", warm: LEGW, cool: LEGC, ex: [X.deadlift(), X.legPress(), X.lunge(), X.legExt(), X.seatCalf()] },
    REST("u67", "Days 6 & 7: Rest", "Full rest.")
  ]},
  { id: "empty", name: "Start empty", blurb: "No exercises yet. Build your own plan from the 1,212-exercise library.", days: [
    { id: "e1", title: "Day 1", type: "upper", ex: [] },
    { id: "e2", title: "Day 2", type: "upper", ex: [] },
    { id: "e3", title: "Day 3", type: "upper", ex: [] }
  ]}
];
