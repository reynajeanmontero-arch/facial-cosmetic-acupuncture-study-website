// Acupoint data for the study site.
// Locations follow the WHO Standard Acupuncture Point Locations (2008) wording where possible.
// Depths are typical textbook ranges; facial cosmetic practice usually needles shallower.
// lab (optional): [textX, textY, anchor, labelOnRightCopy, leaderEndX, leaderEndY].
// x/y are positions on the face diagram (viewBox 0 0 300 420), viewer's-left side; bilateral points are mirrored.

window.REGIONS = [
  { id: "forehead", name: "Forehead", short: "Forehead" },
  { id: "eye", name: "Eye / Periorbital", short: "Eye" },
  { id: "cheek", name: "Cheek / Midface", short: "Cheek" },
  { id: "jaw", name: "Jaw / Neck", short: "Jaw & neck" }
];

window.POINTS = [
  // ---------- Forehead ----------
  {
    code: "GV24", pinyin: "Shenting", english: "Spirit Court", region: "forehead", bilateral: false, x: 150, y: 54,
    loc: "On the head, 0.5 cun superior to the anterior hairline, on the anterior median line.",
    landmark: "Find the natural front hairline at the midline, then measure 0.5 cun up into the hair.",
    fn: "Calms the Shen and clears the head. Used in facial work to relax a tense forehead and support sleep and stress, which show on the face.",
    angle: "Transverse (horizontal), usually directed posteriorly or toward the forehead.",
    depth: "0.5 – 0.8 cun",
    caution: "Scalp bleeds easily; press firmly after withdrawal. Skull is directly beneath, so never needle perpendicular."
  },
  {
    code: "GB14", pinyin: "Yangbai", english: "Yang White", region: "forehead", bilateral: true, x: 116, y: 116, lab: [193, 119, "start", 1],
    loc: "On the head, 1 cun superior to the eyebrow, directly superior to the centre of the pupil.",
    landmark: "Ask the person to look straight ahead. Go up from the pupil to 1 cun above the eyebrow.",
    fn: "Expels Wind and benefits the eyes. A key point for horizontal forehead lines, drooping brows and frontalis tension.",
    angle: "Transverse, usually directed inferiorly toward the eyebrow (or threaded toward Yuyao).",
    depth: "0.3 – 0.5 cun",
    caution: "Very thin tissue over bone. Stay subcutaneous; perpendicular needling will strike the frontal bone."
  },
  {
    code: "GV29", pinyin: "Yintang", english: "Hall of Impression", region: "forehead", bilateral: false, x: 150, y: 138, lab: [150, 150, "middle"],
    loc: "On the head, in the depression between the medial ends of the eyebrows. (WHO 2008 code GV29; formerly the extra point EX-HN3.)",
    landmark: "Midpoint between the inner ends of the two eyebrows, on the midline.",
    fn: "Calms the mind and clears the nose. Used for the vertical frown lines (the \"11s\") between the brows and for stress-related tension.",
    angle: "Pinch up the skin and needle transversely, directed inferiorly toward the nose.",
    depth: "0.3 – 0.5 cun",
    caution: "Nasal bone lies close beneath. Keep the needle in the lifted skin fold."
  },
  {
    code: "ST8", pinyin: "Touwei", english: "Head Corner", region: "forehead", bilateral: true, x: 88, y: 70,
    loc: "On the head, 0.5 cun directly superior to the anterior hairline at the corner of the forehead, 4.5 cun lateral to the anterior median line.",
    landmark: "Find the corner of the hairline (temple recess). Go 0.5 cun into the hair; the temporalis moves under your finger when the jaw clenches.",
    fn: "Expels Wind and clears the head. Used for upper face lift, temple tension and headaches that tighten the forehead.",
    angle: "Transverse, directed posteriorly or downward along the scalp.",
    depth: "0.5 – 1.0 cun",
    caution: "Superficial temporal vessels run nearby. Palpate for a pulse and needle away from it."
  },
  {
    code: "EX-HN5", pinyin: "Taiyang", english: "Supreme Yang", region: "forehead", bilateral: true, x: 80, y: 150, lab: [44, 141.5, "end", 0, 46, 138],
    loc: "In the temple region, in the depression about one finger-breadth posterior to the midpoint between the lateral end of the eyebrow and the outer canthus.",
    landmark: "Find the soft hollow at the temple, behind the outer corner of the eye and brow.",
    fn: "Clears heat, relieves pain and brightens the eyes. Used for temple tension, crow's feet at their outer edge and tired-looking eyes.",
    angle: "Perpendicular or oblique, or transverse posteriorly.",
    depth: "0.3 – 0.5 cun",
    caution: "Superficial temporal artery and its branches are close. Bruises easily; apply pressure on withdrawal."
  },

  // ---------- Eye / Periorbital ----------
  {
    code: "BL2", pinyin: "Zanzhu", english: "Gathered Bamboo", region: "eye", bilateral: true, x: 136, y: 136, lab: [136, 126, "middle"],
    loc: "On the head, in the depression at the medial end of the eyebrow.",
    landmark: "At the inner end of the brow; you can often feel the supraorbital (frontal) notch.",
    fn: "Expels Wind, clears heat and brightens the eyes. Used for frown lines, puffiness and heaviness of the upper lid.",
    angle: "Transverse, directed laterally along the brow (toward Yuyao) or inferiorly.",
    depth: "0.3 – 0.5 cun",
    caution: "Supratrochlear vessels lie here. Do not manipulate strongly; press after removal to prevent bruising."
  },
  {
    code: "EX-HN4", pinyin: "Yuyao", english: "Fish Waist", region: "eye", bilateral: true, x: 116, y: 131, lab: [108, 124, "end"],
    loc: "On the head, directly superior to the pupil, in the middle of the eyebrow.",
    landmark: "Look straight ahead; the point is in the brow directly above the pupil.",
    fn: "Relaxes the sinews and brightens the eyes. Used to lift a drooping brow and soften upper lid hooding.",
    angle: "Transverse, directed medially or laterally along the brow.",
    depth: "0.3 – 0.5 cun",
    caution: "Thin tissue over the orbital rim. Stay in the brow; never angle down toward the eye."
  },
  {
    code: "TE23", pinyin: "Sizhukong", english: "Silk Bamboo Hollow", region: "eye", bilateral: true, x: 95, y: 136,
    loc: "On the head, in the depression at the lateral end of the eyebrow.",
    landmark: "At the outer tail of the eyebrow, in a small hollow on the bone. Also written SJ23.",
    fn: "Expels Wind and brightens the eyes. Used to lift the brow tail and soften crow's feet.",
    angle: "Transverse, directed posteriorly or toward Yuyao.",
    depth: "0.3 – 0.5 cun",
    caution: "Bruises easily. Gentle insertion only; moxibustion is traditionally avoided here."
  },
  {
    code: "GB1", pinyin: "Tongziliao", english: "Pupil Bone Hole", region: "eye", bilateral: true, x: 92, y: 163, lab: [44, 160.5, "end", 0, 46, 157],
    loc: "On the head, in the depression 0.5 cun lateral to the outer canthus of the eye.",
    landmark: "Just outside the outer corner of the eye, in the hollow on the lateral orbital rim.",
    fn: "Expels Wind, clears heat and brightens the eyes. A classic point for crow's feet.",
    angle: "Transverse, directed posteriorly (away from the eye).",
    depth: "0.3 – 0.5 cun",
    caution: "Always direct away from the eyeball. Vessels are superficial; press after withdrawal."
  },
  {
    code: "BL1", pinyin: "Jingming", english: "Bright Eyes", region: "eye", bilateral: true, x: 137, y: 159, lab: [131, 151, "end"],
    loc: "On the face, in the depression between the superomedial parts of the inner canthus of the eye and the medial wall of the orbit.",
    landmark: "Just above and inside the inner corner of the eye.",
    fn: "Brightens the eyes and expels Wind. Used for dark circles and tired eyes. Often studied but avoided in cosmetic sessions.",
    angle: "Advanced technique only: ask the person to close the eye, gently move the eyeball laterally, insert slowly perpendicular along the orbital wall with no lifting, thrusting or rotating.",
    depth: "0.3 – 0.5 cun (advanced; often replaced by acupressure)",
    caution: "High risk of bleeding into the orbit. Many cosmetic protocols do not needle this point; use acupressure instead unless fully trained."
  },
  {
    code: "ST1", pinyin: "Chengqi", english: "Tear Container", region: "eye", bilateral: true, x: 116, y: 175,
    loc: "On the face, between the eyeball and the infraorbital margin, directly inferior to the pupil.",
    landmark: "Look straight ahead. Below the pupil, just above the bony lower rim of the orbit.",
    fn: "Expels Wind and brightens the eyes. Used for under-eye puffiness and dark circles.",
    angle: "Advanced technique only: push the eyeball gently upward, insert slowly perpendicular along the orbital margin with no manipulation.",
    depth: "0.3 – 0.7 cun (advanced; many use 0.1 – 0.2 cun or acupressure)",
    caution: "Very vascular; a black eye is common. Never manipulate. Most cosmetic courses teach very shallow needling or acupressure here."
  },

  // ---------- Cheek / Midface ----------
  {
    code: "ST2", pinyin: "Sibai", english: "Four Whites", region: "cheek", bilateral: true, x: 116, y: 190,
    loc: "On the face, in the infraorbital foramen.",
    landmark: "Directly below the pupil, about 1 cun below the eye; feel the small notch (foramen) in the cheekbone.",
    fn: "Expels Wind and brightens the eyes. Used for under-eye hollows, puffiness and to brighten the complexion.",
    angle: "Perpendicular or slightly oblique.",
    depth: "0.2 – 0.3 cun",
    caution: "Do not needle deeply into the foramen: the infraorbital nerve and vessels pass through it."
  },
  {
    code: "ST3", pinyin: "Juliao", english: "Great Bone Hole", region: "cheek", bilateral: true, x: 116, y: 233,
    loc: "On the face, directly inferior to the pupil, at the same level as the inferior border of the ala of the nose.",
    landmark: "Draw a line down from the pupil and across from the bottom of the nostril wing; the point is where they meet.",
    fn: "Expels Wind and reduces swelling. Used to lift the cheek and soften the upper nasolabial fold.",
    angle: "Oblique or transverse, often directed toward the nasolabial fold.",
    depth: "0.3 – 0.5 cun",
    caution: "Facial vessels nearby. Gentle insertion; press after withdrawal."
  },
  {
    code: "LI20", pinyin: "Yingxiang", english: "Welcome Fragrance", region: "cheek", bilateral: true, x: 129, y: 229, lab: [126, 222, "end"],
    loc: "On the face, in the nasolabial sulcus, at the same level as the midpoint of the lateral border of the ala of the nose.",
    landmark: "In the smile-line groove, beside the widest part of the nostril wing.",
    fn: "Expels Wind and opens the nose. Used for nasolabial folds, redness around the nose and midface puffiness.",
    angle: "Oblique or transverse, directed superomedially.",
    depth: "0.3 – 0.5 cun",
    caution: "Angular artery runs along the side of the nose. Moxibustion is traditionally avoided."
  },
  {
    code: "SI18", pinyin: "Quanliao", english: "Cheek Bone Hole", region: "cheek", bilateral: true, x: 98, y: 214, lab: [44, 247.5, "end", 0, 46, 244],
    loc: "On the face, inferior to the zygomatic bone, directly inferior to the outer canthus of the eye.",
    landmark: "Go straight down from the outer corner of the eye to the hollow under the cheekbone.",
    fn: "Expels Wind and relieves pain. A main lift point for the cheek and for sagging midface tissue.",
    angle: "Perpendicular, or oblique toward the cheek.",
    depth: "0.3 – 0.5 cun",
    caution: "Transverse facial vessels pass nearby. Stay shallow in cosmetic work."
  },
  {
    code: "ST4", pinyin: "Dicang", english: "Earth Granary", region: "cheek", bilateral: true, x: 122, y: 281,
    loc: "On the face, 0.4 cun lateral to the angle of the mouth.",
    landmark: "Just outside the corner of the mouth, in line with the pupil.",
    fn: "Expels Wind and benefits the mouth. Used for marionette lines and drooping mouth corners.",
    angle: "Transverse, often threaded toward ST6 (Jiache).",
    depth: "0.5 – 0.8 cun",
    caution: "Labial vessels lie close. Keep subcutaneous; check for bleeding after removal."
  },
  {
    code: "GV26", pinyin: "Shuigou", english: "Water Trough (also Renzhong)", region: "cheek", bilateral: false, x: 150, y: 256,
    loc: "On the face, at the midpoint of the philtrum midline. (Traditional texts: junction of the upper third and lower two-thirds of the philtrum.)",
    landmark: "In the groove between the nose and upper lip, on the midline.",
    fn: "Restores consciousness and calms the mind. Used cosmetically for fine lines above the upper lip.",
    angle: "Oblique, directed superiorly.",
    depth: "0.3 – 0.5 cun",
    caution: "Quite painful. Use a very fine needle and a calm, quick insertion."
  },

  // ---------- Jaw / Neck ----------
  {
    code: "CV24", pinyin: "Chengjiang", english: "Sauce Receptacle", region: "jaw", bilateral: false, x: 150, y: 305,
    loc: "On the face, in the depression in the centre of the mentolabial sulcus.",
    landmark: "In the dip between the lower lip and the chin, on the midline.",
    fn: "Expels Wind and benefits the face. Used for chin dimpling and lines at the mouth.",
    angle: "Oblique, directed superiorly.",
    depth: "0.2 – 0.3 cun",
    caution: "Thin tissue over bone. Stay shallow."
  },
  {
    code: "ST6", pinyin: "Jiache", english: "Jaw Bone", region: "jaw", bilateral: true, x: 90, y: 276,
    loc: "On the face, one finger-breadth (middle finger) anterosuperior to the angle of the mandible.",
    landmark: "Ask the person to clench the teeth. The point is on the highest bulge of the masseter muscle.",
    fn: "Expels Wind and relaxes the sinews. Used for jaw tension, jawline definition and teeth clenching.",
    angle: "Perpendicular, or transverse toward ST4 (Dicang).",
    depth: "0.3 – 0.5 cun",
    caution: "Ask the person to relax the jaw before insertion. Avoid if the joint is acutely painful."
  },
  {
    code: "ST5", pinyin: "Daying", english: "Great Reception", region: "jaw", bilateral: true, x: 104, y: 308,
    loc: "On the face, anterior to the angle of the mandible, in the depression anterior to the masseter attachment, over the facial artery.",
    landmark: "Clench the teeth to find the front edge of the masseter at the jawline; you will feel the facial artery pulse.",
    fn: "Expels Wind and reduces swelling. Used for jowls and jawline puffiness.",
    angle: "Oblique, avoiding the artery.",
    depth: "0.3 – 0.5 cun",
    caution: "Palpate the facial artery and needle beside it, never into it."
  },
  {
    code: "ST7", pinyin: "Xiaguan", english: "Below the Joint", region: "jaw", bilateral: true, x: 80, y: 186, lab: [44, 173.5, "end", 0, 46, 170],
    loc: "On the face, in the depression between the midpoint of the inferior border of the zygomatic arch and the mandibular notch.",
    landmark: "Locate with the mouth closed: the hollow in front of the ear, under the cheekbone arch. It fills when the mouth opens.",
    fn: "Benefits the ear and teeth and relieves pain. Used for jaw tension and to release the masseter.",
    angle: "Perpendicular, with the mouth closed.",
    depth: "0.5 – 1.0 cun",
    caution: "Ask the person to keep the mouth closed while the needle is in."
  },
  {
    code: "SI19", pinyin: "Tinggong", english: "Palace of Hearing", region: "jaw", bilateral: true, x: 68, y: 196, lab: [44, 195.5, "end", 0, 46, 192],
    loc: "On the face, anterior to the tragus, in the depression posterior to the condylar process of the mandible.",
    landmark: "Ask the person to open the mouth slightly. The point is in the hollow right in front of the small flap of the ear.",
    fn: "Benefits the ears and calms the mind. Used for jaw joint tension and as a frame point at the side of the face.",
    angle: "Perpendicular, with the mouth open.",
    depth: "0.5 – 1.0 cun",
    caution: "Keep the mouth open while needling. Superficial temporal artery is close."
  },
  {
    code: "CV23", pinyin: "Lianquan", english: "Corner Spring", region: "jaw", bilateral: false, x: 150, y: 356,
    loc: "In the anterior region of the neck, superior to the laryngeal prominence, in the depression superior to the hyoid bone, on the anterior median line.",
    landmark: "With the head slightly back, in the hollow just above the hyoid bone, on the midline under the chin.",
    fn: "Benefits the tongue and throat. Used cosmetically for a soft or double chin.",
    angle: "Oblique, directed toward the root of the tongue.",
    depth: "0.5 – 0.8 cun",
    caution: "Neck structures are close. Stay shallow in cosmetic work."
  },
  {
    code: "ST9", pinyin: "Renying", english: "Person's Welcome", region: "jaw", bilateral: true, x: 124, y: 376,
    loc: "In the anterior region of the neck, at the same level as the superior border of the thyroid cartilage, anterior to the sternocleidomastoid muscle, over the common carotid artery.",
    landmark: "Level with the top of the Adam's apple, at the front edge of the neck muscle, where the carotid pulse is felt.",
    fn: "Regulates Qi and Blood. Used for neck lines. Studied for location; rarely needled in cosmetic work.",
    angle: "Advanced technique only: push the artery aside and insert slowly, perpendicular.",
    depth: "0.3 – 0.8 cun (advanced; often acupressure only)",
    caution: "Lies over the carotid artery and carotid sinus. Never needle both sides together. Most cosmetic courses avoid needling it."
  }
];
