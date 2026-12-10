// Botanica Luxe — Catalog, Reviews, Orders & Quiz Data
(function (global) {
  const escapeXml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

  /**
   * Generates a crisp botanical skincare product SVG data URI so every SKU
   * renders cleanly even offline or if a remote CDN image fails.
   */
  function createProductArtwork(label, sublabel, accent = "#3E4A39", bg = "#EDE2D5", vessel = "dropper") {
    const safeLabel = escapeXml(label);
    const safeSub = escapeXml(sublabel);

    let vesselSvg = "";
    if (vessel === "jar") {
      vesselSvg = `
        <rect x="132" y="135" width="136" height="30" rx="8" fill="${accent}" />
        <rect x="124" y="165" width="152" height="118" rx="22" fill="#FFFFFF" stroke="${accent}" stroke-width="3" />
        <rect x="142" y="190" width="116" height="68" rx="8" fill="#FAF7F2" />
      `;
    } else if (vessel === "tube") {
      vesselSvg = `
        <path d="M150 96 L250 96 L236 254 L164 254 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="3" />
        <rect x="150" y="88" width="100" height="14" rx="4" fill="${accent}" />
        <rect x="176" y="254" width="48" height="32" rx="6" fill="${accent}" />
        <rect x="166" y="142" width="68" height="62" rx="6" fill="#FAF7F2" />
      `;
    } else if (vessel === "mist") {
      vesselSvg = `
        <rect x="182" y="88" width="36" height="28" rx="6" fill="${accent}" />
        <rect x="172" y="114" width="56" height="16" rx="4" fill="#7A582F" />
        <rect x="146" y="130" width="108" height="156" rx="24" fill="#FFFFFF" stroke="${accent}" stroke-width="3" />
        <rect x="162" y="166" width="76" height="78" rx="8" fill="#FAF7F2" />
      `;
    } else if (vessel === "kit") {
      vesselSvg = `
        <rect x="92" y="132" width="216" height="150" rx="16" fill="#FFFFFF" stroke="${accent}" stroke-width="3" />
        <rect x="92" y="132" width="216" height="38" rx="14" fill="${accent}" />
        <rect x="122" y="192" width="156" height="60" rx="8" fill="#FAF7F2" />
      `;
    } else {
      // dropper / pump bottle
      vesselSvg = `
        <rect x="188" y="72" width="24" height="34" rx="10" fill="#292B28" />
        <rect x="176" y="102" width="48" height="18" rx="5" fill="${accent}" />
        <path d="M148 148 Q148 122 174 120 L226 120 Q252 122 252 148 L252 272 Q252 288 236 288 L164 288 Q148 288 148 272 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="3" />
        <rect x="162" y="164" width="76" height="86" rx="8" fill="#FAF7F2" />
      `;
    }

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${bg}" />
            <stop offset="100%" stop-color="#FAF7F2" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bgGrad)" />
        <circle cx="320" cy="88" r="76" fill="${accent}" fill-opacity="0.08" />
        <circle cx="84" cy="316" r="90" fill="#C49A6C" fill-opacity="0.12" />
        <path d="M62 232 C80 185, 118 170, 146 196 C120 220, 92 234, 62 232 Z" fill="${accent}" fill-opacity="0.20" />
        <path d="M338 242 C314 198, 280 184, 254 208 C280 232, 308 244, 338 242 Z" fill="${accent}" fill-opacity="0.18" />
        ${vesselSvg}
        <text x="200" y="204" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${accent}">${safeLabel}</text>
        <text x="200" y="224" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" letter-spacing="1.2" fill="#474743">${safeSub}</text>
        <text x="200" y="346" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#474743">BOTANICA LUXE</text>
      </svg>
    `.trim();

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  const HERO_IMAGE =
    "https://lh3.googleusercontent.com/aida/ALJJyrBOMB0X1fzgEEiANpXMeW6QsUJ2NM_tJ3t8bAO7_4iHzZWdENDKz8ld3IbRxYsQSXzYH4o2ozJ3YjzzVX4lNZUdeVqY53ZmUncp3Oxa0uFzkdfiE-jG8KEzjCKfxEOrFd-VRHZHG4PZvolQsHb86QQZtClVLZLf0AtZjsTi5zWBUfnvIYkPAYioDkhHnzkP7UIzJKoXj5geTkvrTjd-OgZS6zfSJ-yHscVhlnYoh41sRUcCYzVUnZXx";
  const HERO_FALLBACK = createProductArtwork("RITUAL", "CLINICAL BOTANICALS", "#3E4A39", "#EDE2D5", "kit");

  const CATEGORIES = [
    "All",
    "Face Wash",
    "Face Serums",
    "Moisturizers",
    "Sunscreens",
    "Face Toners",
    "Face Masks",
    "Eye Creams",
    "Lip Care",
    "Body Lotion",
    "Anti-Acne Products",
    "Skincare Kits",
  ];

  const SKIN_TYPES = ["All Skin Types", "Oily", "Dry", "Combination", "Sensitive", "Blemish-Prone"];

  const INITIAL_PRODUCTS = [
    {
      id: "p1",
      name: "Botanical Amino Gentle Cleanser",
      brand: "Botanica Luxe",
      category: "Face Wash",
      price: 649,
      originalPrice: 799,
      rating: 4.8,
      reviewsCount: 312,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrBGwS6-J0xNyBravKEN_dvbsGm8r4K4-spj_uA9Nh-UdFut5lsq8JbzhJP6fO61ir3quE8xJy2cJ3JvUYsA1j6XKfdubfI2LB6pOUfwDN6ceOmZvHwNEl_TBe8IEDtTycNCc191pW2Z_ogp1KeWVFINmAjSlfAEH4q1Ppb992Y7ZaGjP37cjKq895Etvmn9CRG4mf7cnJmF35c2m5LpXgItP-jm2ABTS-emnsspEjjd9OEFi0Jmr3L9sjKeCA",
      fallbackImage: createProductArtwork("AMINO", "GENTLE CLEANSER", "#3E4A39", "#EDE2D5", "dropper"),
      badge: "Best Seller",
      isNew: false,
      stock: 48,
      skinType: "All Skin Types, Sensitive",
      concerns: ["Barrier Repair", "Hydration"],
      sizes: ["100 ml", "200 ml"],
      ingredients: "Oat Amino Acids, Centella Asiatica, Panthenol (B5), Glycerin",
      benefits: "Gently lifts daily impurities and excess sebum without stripping the skin's natural moisture barrier.",
      howToUse: "Massage 1–2 pumps onto damp skin for 30 seconds morning and evening, then rinse with lukewarm water.",
    },
    {
      id: "p2",
      name: "Niacinamide 10% + Zinc Clarifying Serum",
      brand: "PureForm Clinical",
      category: "Face Serums",
      price: 799,
      originalPrice: 999,
      rating: 4.9,
      reviewsCount: 540,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrAZ6dIShujg6wgfOMyi3QtJ52NQyuTDHtZZtXRkCYajGd7L2-rMZcd2h-HOpk7EAlj-OZleGypKZniUbei67ID85gyQBRCbRTrOntK5-jXU9SnKTcBj_0mz76IvqrgreR7JfWC-ex87Xog3EpLVqscGl1yN3Ooj46lYtgKnsLLxKf6UTndc5IEBsGHi7GFMvyCN7vsMDpRzmR2exUk2eVCJO0iSHXFC7hqTU5Q5vCTRsj0UqAW4LB7F-g",
      fallbackImage: createProductArtwork("10% B3", "CLARIFYING SERUM", "#3E4A39", "#D9E7D0", "dropper"),
      badge: "Best Seller",
      isNew: false,
      stock: 64,
      skinType: "Oily, Combination, Blemish-Prone",
      concerns: ["Acne & Blemishes", "Dullness & Tone"],
      sizes: ["30 ml", "50 ml"],
      ingredients: "10% Niacinamide, 1% Zinc PCA, Hyaluronic Acid, Licorice Root Extract",
      benefits: "Visibly refines pore appearance, balances surface oiliness, and promotes an even-toned, radiant complexion.",
      howToUse: "Apply 3–4 drops to clean, slightly damp skin before moisturizer morning and night.",
    },
    {
      id: "p3",
      name: "Ceramide + Squalane Barrier Cream",
      brand: "DermShield",
      category: "Moisturizers",
      price: 949,
      originalPrice: 1199,
      rating: 4.8,
      reviewsCount: 418,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrCr-U3S_XjAgtyT7Bae2NfhChotmSoa5CbHlwWaD1lqtWMK1SZvslkL3x6kPjdrUyAouWNc1lNQzvF1F6d1HU9LGN4lZSsRgAnHOD5eDczQRdecRTOBPBokAD1mCM1sl2F2mzCwnZlgfaTzknzUBUw2zSWv4D5vfWbN58XtIe5jAMG27qHx6JlFLZWzp5I5RCEWKowy1_fN-zVimpGnzf4GiRE-gOVmSuVP7y0gxLohCLUgyJY7sXxua68coQl0",
      fallbackImage: createProductArtwork("CERAMIDE", "BARRIER CREAM", "#7A582F", "#FFEEDF", "jar"),
      badge: "Best Seller",
      isNew: false,
      stock: 35,
      skinType: "Dry, Normal, Sensitive",
      concerns: ["Barrier Repair", "Hydration"],
      sizes: ["50 g", "100 g"],
      ingredients: "Ceramides NP/AP/EOP, Olive Squalane, Shea Butter, Colloidal Oatmeal",
      benefits: "Delivers 24-hour cushiony hydration and helps reinforce the skin's protective lipid barrier.",
      howToUse: "Smooth a pea-sized amount over face and neck as the final step in your evening routine or before SPF.",
    },
    {
      id: "p4",
      name: "Invisible Mineral Fluid SPF 50 PA++++",
      brand: "Solarix Botanicals",
      category: "Sunscreens",
      price: 849,
      originalPrice: 999,
      rating: 4.7,
      reviewsCount: 289,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrBdo378j-8XSRjI0rBFDr4bhDZJBeNHs7-zwc3JlUD5O-tnpqDmfyIGGfQ7I9dyxVdi_U9ATwuf3anduDhqy-h_zllR81X76TZ-DIWSOcGbdYAOAyzaJNEP3dMTiqmvuvpcUsf3qAeGuUvgRdNMeUPcOofu0gWWwfAWQScbNVWrNii9Rcn7zrkLgxUZpm4sai5bxONY1RTEOarrPcbkr07PRbO6OvBh_O3uZsgZBkW6M-TTocRXFEEI850_8zo",
      fallbackImage: createProductArtwork("SPF 50", "MINERAL FLUID", "#7A582F", "#EDE2D5", "tube"),
      badge: "New Arrival",
      isNew: true,
      stock: 52,
      skinType: "All Skin Types",
      concerns: ["Sun Protection", "Dullness & Tone"],
      sizes: ["50 ml", "100 ml"],
      ingredients: "Non-Nano Zinc Oxide, Green Tea Polyphenols, Vitamin E, Bisabolol",
      benefits: "Broad-spectrum UVA/UVB protection with a weightless, zero-white-cast satin finish.",
      howToUse: "Apply two finger-lengths evenly to face and neck 15 minutes before sun exposure. Reapply every 2–3 hours.",
    },
    {
      id: "p5",
      name: "Rosewater & PHA Pore-Refining Toner",
      brand: "Botanica Luxe",
      category: "Face Toners",
      price: 599,
      originalPrice: 749,
      rating: 4.7,
      reviewsCount: 194,
      image: createProductArtwork("PHA 4%", "CALMING TONER", "#3E4A39", "#EDE2D5", "mist"),
      fallbackImage: createProductArtwork("PHA 4%", "CALMING TONER", "#3E4A39", "#EDE2D5", "mist"),
      badge: "Alcohol-Free",
      isNew: false,
      stock: 41,
      skinType: "Combination, Sensitive, Oily",
      concerns: ["Hydration", "Dullness & Tone"],
      sizes: ["120 ml", "200 ml"],
      ingredients: "4% Gluconolactone (PHA), Damask Rose Hydrosol, Betaine, Allantoin",
      benefits: "Gently sweeps away post-cleanse residue while balancing skin pH and prepping for serum absorption.",
      howToUse: "Spritz directly onto clean skin or press gently with palms after cleansing morning and evening.",
    },
    {
      id: "p6",
      name: "Matcha & Kaolin Detox Clay Mask",
      brand: "Botanica Luxe",
      category: "Face Masks",
      price: 749,
      originalPrice: 899,
      rating: 4.8,
      reviewsCount: 162,
      image: createProductArtwork("MATCHA", "DETOX CLAY MASK", "#3E4A39", "#D9E7D0", "jar"),
      fallbackImage: createProductArtwork("MATCHA", "DETOX CLAY MASK", "#3E4A39", "#D9E7D0", "jar"),
      badge: "Weekly Ritual",
      isNew: false,
      stock: 29,
      skinType: "Oily, Combination, Blemish-Prone",
      concerns: ["Acne & Blemishes", "Dullness & Tone"],
      sizes: ["75 g"],
      ingredients: "French Kaolin Clay, Uji Matcha Extract, Willow Bark, Aloe Juice",
      benefits: "Draws out excess congestion without cracking or over-drying, leaving pores visibly refined.",
      howToUse: "Apply an even layer to clean skin 1–2 times weekly. Leave on for 10 minutes, then rinse with warm water.",
    },
    {
      id: "p7",
      name: "Caffeine + Peptide Brightening Eye Cream",
      brand: "PureForm Clinical",
      category: "Eye Creams",
      price: 899,
      originalPrice: 1099,
      rating: 4.6,
      reviewsCount: 147,
      image: createProductArtwork("PEPTIDE", "EYE CREAM", "#7A582F", "#FFEEDF", "tube"),
      fallbackImage: createProductArtwork("PEPTIDE", "EYE CREAM", "#7A582F", "#FFEEDF", "tube"),
      badge: "Depuffing",
      isNew: true,
      stock: 22,
      skinType: "All Skin Types",
      concerns: ["Dullness & Tone", "Hydration"],
      sizes: ["15 ml"],
      ingredients: "2% Caffeine, Matrixyl Peptides, Bakuchiol, Niacinamide",
      benefits: "Visibly awakens tired under-eyes, softens fine dehydration lines, and reduces morning puffiness.",
      howToUse: "Tap a rice-grain amount gently along the orbital bone with your ring finger morning and night.",
    },
    {
      id: "p8",
      name: "Shea & Honey Overnight Lip Balm",
      brand: "Botanica Luxe",
      category: "Lip Care",
      price: 399,
      originalPrice: 499,
      rating: 4.9,
      reviewsCount: 388,
      image: createProductArtwork("SHEA", "OVERNIGHT LIP BALM", "#7A582F", "#FFEEDF", "jar"),
      fallbackImage: createProductArtwork("SHEA", "OVERNIGHT LIP BALM", "#7A582F", "#FFEEDF", "jar"),
      badge: "Cult Favorite",
      isNew: false,
      stock: 76,
      skinType: "Dry, Sensitive, All Skin Types",
      concerns: ["Barrier Repair", "Hydration"],
      sizes: ["15 g"],
      ingredients: "Raw Shea Butter, Wildflower Honey Extract, Jojoba Esters, Vitamin E",
      benefits: "Seals in rich overnight moisture to restore supple, flake-free lips by morning.",
      howToUse: "Glide a generous layer over lips before sleep or anytime lips feel dry.",
    },
    {
      id: "p9",
      name: "Oat & Ceramide Silky Body Lotion",
      brand: "DermShield",
      category: "Body Lotion",
      price: 699,
      originalPrice: 849,
      rating: 4.8,
      reviewsCount: 215,
      image: createProductArtwork("OAT MILK", "BODY LOTION", "#3E4A39", "#EDE2D5", "dropper"),
      fallbackImage: createProductArtwork("OAT MILK", "BODY LOTION", "#3E4A39", "#EDE2D5", "dropper"),
      badge: "Fragrance-Free",
      isNew: false,
      stock: 54,
      skinType: "Dry, Sensitive, Normal",
      concerns: ["Barrier Repair", "Hydration"],
      sizes: ["250 ml", "400 ml"],
      ingredients: "Colloidal Oat Flour, Ceramide NP, Sweet Almond Oil, Urea 5%",
      benefits: "Fast-absorbing body emulsion that calms dryness and keeps skin velvety smooth all day.",
      howToUse: "Massage generously onto slightly damp skin immediately after showering.",
    },
    {
      id: "p10",
      name: "Salicylic 2% + Centella Blemish Gel",
      brand: "PureForm Clinical",
      category: "Anti-Acne Products",
      price: 549,
      originalPrice: 699,
      rating: 4.8,
      reviewsCount: 276,
      image: createProductArtwork("BHA 2%", "BLEMISH GEL", "#3E4A39", "#D9E7D0", "tube"),
      fallbackImage: createProductArtwork("BHA 2%", "BLEMISH GEL", "#3E4A39", "#D9E7D0", "tube"),
      badge: "Targeted Care",
      isNew: false,
      stock: 38,
      skinType: "Oily, Blemish-Prone, Combination",
      concerns: ["Acne & Blemishes"],
      sizes: ["30 ml"],
      ingredients: "2% Encapsulated Salicylic Acid, Madecassoside, Tea Tree Hydrosol, Zinc",
      benefits: "Unclogs congested pores and visibly calms active blemishes without stinging or peeling.",
      howToUse: "Apply a thin layer to blemish-prone areas in the evening, followed by a barrier moisturizer.",
    },
    {
      id: "p11",
      name: "Vitamin C 15% + Ferulic Radiance Serum",
      brand: "Botanica Luxe",
      category: "Face Serums",
      price: 1149,
      originalPrice: 1399,
      rating: 4.9,
      reviewsCount: 421,
      image: createProductArtwork("VIT C 15%", "RADIANCE SERUM", "#7A582F", "#FFEEDF", "dropper"),
      fallbackImage: createProductArtwork("VIT C 15%", "RADIANCE SERUM", "#7A582F", "#FFEEDF", "dropper"),
      badge: "Editor's Pick",
      isNew: true,
      stock: 31,
      skinType: "All Skin Types, Combination, Dry",
      concerns: ["Dullness & Tone", "Sun Protection"],
      sizes: ["30 ml"],
      ingredients: "15% Ethyl Ascorbic Acid, 0.5% Ferulic Acid, Vitamin E, Kakadu Plum",
      benefits: "Brightens dullness, fades post-blemish marks, and boosts antioxidant defense beneath sunscreen.",
      howToUse: "Press 3–4 drops onto clean, dry skin every morning before moisturizer and SPF 50.",
    },
    {
      id: "p12",
      name: "4-Step Daily Radiance Skincare Kit",
      brand: "Botanica Luxe",
      category: "Skincare Kits",
      price: 2499,
      originalPrice: 3196,
      rating: 4.9,
      reviewsCount: 184,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrA3NikA3dOIk8yBFHtrbFqljB7zgHLXwd7uIpuSTr-TQB3OQz1cp1mHSZVum6gwtXlH8cLKOXyvQhD4OhQ3ZVt5efLpMFtfRtfBoSQCe7SbQAgqzYlM6GIsgELNf9N4duUaKenAN3w-cI8qs0k1OXLG5qZBgseK6olwhXNFjTCsc8_Iozus_LE2T90T1Q--WxhYMEjEyS2ik3K8raIIcfnUj2lm42qc_M_5Mw6CYVtA5d7dS9RV",
      fallbackImage: createProductArtwork("4-STEP", "RADIANCE KIT", "#3E4A39", "#EDE2D5", "kit"),
      badge: "Value Set",
      isNew: false,
      stock: 19,
      skinType: "All Skin Types",
      concerns: ["Hydration", "Dullness & Tone", "Sun Protection"],
      sizes: ["Full-Size Set (4 pcs)"],
      ingredients: "Amino Cleanser + Niacinamide 10% + Ceramide Cream + Mineral SPF 50",
      benefits: "Complete AM/PM foundational routine curated for balanced hydration, clarity, and daily UV defense.",
      howToUse: "Cleanse, treat with serum, lock in moisture with cream, and finish mornings with SPF 50.",
    },
    {
      id: "p13",
      name: "Clear Balance Anti-Acne 3-Step Kit",
      brand: "PureForm Clinical",
      category: "Skincare Kits",
      price: 1899,
      originalPrice: 2347,
      rating: 4.8,
      reviewsCount: 129,
      image: createProductArtwork("CLARITY", "ANTI-ACNE KIT", "#3E4A39", "#D9E7D0", "kit"),
      fallbackImage: createProductArtwork("CLARITY", "ANTI-ACNE KIT", "#3E4A39", "#D9E7D0", "kit"),
      badge: "Save 19%",
      isNew: true,
      stock: 14,
      skinType: "Oily, Blemish-Prone, Combination",
      concerns: ["Acne & Blemishes", "Barrier Repair"],
      sizes: ["3-Piece Kit"],
      ingredients: "Amino Cleanser + Salicylic 2% Gel + Niacinamide 10% Serum",
      benefits: "Targets congestion and excess oil while keeping the moisture barrier calm and resilient.",
      howToUse: "Use Cleanser morning & night, Niacinamide in AM, and Salicylic Gel on alternating evenings.",
    },
    {
      id: "p14",
      name: "Hyaluronic 2% + Snow Mushroom Gel Moisturizer",
      brand: "Botanica Luxe",
      category: "Moisturizers",
      price: 799,
      originalPrice: 949,
      rating: 4.7,
      reviewsCount: 204,
      image: createProductArtwork("AQUA GEL", "MOISTURIZER", "#3E4A39", "#D9E7D0", "jar"),
      fallbackImage: createProductArtwork("AQUA GEL", "MOISTURIZER", "#3E4A39", "#D9E7D0", "jar"),
      badge: "Oil-Free",
      isNew: false,
      stock: 42,
      skinType: "Oily, Combination, Normal",
      concerns: ["Hydration"],
      sizes: ["50 g", "100 g"],
      ingredients: "Multi-Molecular Hyaluronic Acid, Tremella Fuciformis, Panthenol, Green Tea",
      benefits: "Cooling, oil-free water-gel hydration that plumps skin without heaviness in humid weather.",
      howToUse: "Smooth onto damp skin morning and night after serum.",
    },
  ];

  const INITIAL_REVIEWS = [
    {
      id: "r1",
      productId: "p2",
      author: "Ananya S.",
      product: "Niacinamide 10% + Zinc Clarifying Serum",
      rating: 5,
      date: "04 Dec 2026",
      skinType: "Combination",
      text: "Lightweight texture that absorbs within seconds and layers cleanly under sunscreen without pilling.",
    },
    {
      id: "r2",
      productId: "p3",
      author: "Rohan M.",
      product: "Ceramide + Squalane Barrier Cream",
      rating: 5,
      date: "01 Dec 2026",
      skinType: "Dry & Sensitive",
      text: "Completely calmed my winter flakiness within four nights. Rich without feeling greasy.",
    },
    {
      id: "r3",
      productId: "p4",
      author: "Meera K.",
      product: "Invisible Mineral Fluid SPF 50 PA++++",
      rating: 5,
      date: "27 Nov 2026",
      skinType: "All Skin Types",
      text: "Finally a mineral sunscreen with zero white cast on medium-deep skin tones. Satin finish all day!",
    },
  ];

  const INITIAL_ORDERS = [
    {
      id: "BL-2026-4819",
      date: "06 Dec 2026",
      customer: "Priya Sharma",
      email: "priya.sharma@example.com",
      address: "42, Indiranagar 12th Main, Bengaluru - 560038",
      items: [
        { name: "4-Step Daily Radiance Skincare Kit", qty: 1, price: 2499 },
        { name: "Shea & Honey Overnight Lip Balm", qty: 1, price: 399 },
      ],
      total: 2898,
      paymentMethod: "UPI (Demo)",
      paymentStatus: "Paid",
      statusStep: 3,
      estimatedDelivery: "09 Dec 2026",
    },
    {
      id: "BL-2026-4702",
      date: "24 Nov 2026",
      customer: "Priya Sharma",
      email: "priya.sharma@example.com",
      address: "42, Indiranagar 12th Main, Bengaluru - 560038",
      items: [
        { name: "Botanical Amino Gentle Cleanser", qty: 1, price: 649 },
        { name: "Invisible Mineral Fluid SPF 50 PA++++", qty: 1, price: 849 },
      ],
      total: 1498,
      paymentMethod: "Credit/Debit Card (Demo)",
      paymentStatus: "Paid",
      statusStep: 4,
      estimatedDelivery: "27 Nov 2026",
    },
  ];

  const ORDER_STEPS = ["Order Confirmed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

  const COUPONS = {
    GLOW15: { rate: 0.15, label: "15% off your bag" },
    SAGE10: { rate: 0.10, label: "10% off your bag" },
    WELCOME20: { rate: 0.20, label: "20% off welcome offer" },
  };

  const QUIZ_QUESTIONS = [
    {
      id: "skinType",
      title: "How does your skin feel by midday?",
      options: [
        { label: "Oily / Shiny all over", value: "Oily" },
        { label: "Tight, dry, or flaky", value: "Dry" },
        { label: "Oily T-zone, dry cheeks", value: "Combination" },
        { label: "Easily red or reactive", value: "Sensitive" },
      ],
    },
    {
      id: "concern",
      title: "What is your primary skin goal right now?",
      options: [
        { label: "Clear breakouts & refine pores", value: "Acne & Blemishes" },
        { label: "Boost radiance & fade marks", value: "Dullness & Tone" },
        { label: "Calm redness & repair barrier", value: "Barrier Repair" },
        { label: "Deep, weightless hydration", value: "Hydration" },
      ],
    },
    {
      id: "climate",
      title: "Which moisturizer texture do you prefer?",
      options: [
        { label: "Weightless water-gel", value: "gel" },
        { label: "Rich, cushiony barrier cream", value: "cream" },
      ],
    },
  ];

  const formatINR = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

  global.BotanicaData = {
    HERO_IMAGE,
    HERO_FALLBACK,
    CATEGORIES,
    SKIN_TYPES,
    INITIAL_PRODUCTS,
    INITIAL_REVIEWS,
    INITIAL_ORDERS,
    ORDER_STEPS,
    COUPONS,
    QUIZ_QUESTIONS,
    formatINR,
    createProductArtwork,
  };
})(window);
