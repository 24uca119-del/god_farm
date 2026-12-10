// Botanica Luxe — Application Views
(function (global) {
  const h = React.createElement;
  const { useState } = React;
  const {
    HERO_IMAGE,
    HERO_FALLBACK,
    CATEGORIES,
    SKIN_TYPES,
    ORDER_STEPS,
    COUPONS,
    formatINR,
  } = global.BotanicaData;
  const { ProductImage, ProductCard } = global.BotanicaComponents;

  function HomeView({
    products,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    selectedSkinType,
    setSelectedSkinType,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    wishlist,
    reviews,
    onOpenPDP,
    onToggleWishlist,
    onAddToCart,
    onQuickView,
    onOpenQuiz,
  }) {
    return h(
      React.Fragment,
      null,
      // Hero Banner
      h(
        "section",
        {
          className:
            "relative rounded-xl overflow-hidden bg-light-surface-container border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 items-center animate-fade-up",
        },
        h(
          "div",
          { className: "lg:col-span-6 p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md" },
          h(
            "span",
            {
              className:
                "self-start px-gutter-md py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm",
            },
            "Dermatologist-Tested Formulations"
          ),
          h(
            "h1",
            { className: "font-headline text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance" },
            "Thoughtful Rituals for Resilient, Luminous Skin"
          ),
          h(
            "p",
            { className: "font-body text-body-md text-light-on-surface-variant max-w-prose" },
            "Clean botanical actives paired with proven clinical ingredients—ceramides, niacinamide, and mineral UV filters crafted for everyday barrier care."
          ),
          h(
            "div",
            { className: "flex flex-wrap items-center gap-gutter-sm pt-gutter-xs" },
            h(
              "button",
              {
                type: "button",
                onClick: () => setSelectedCategory("Face Serums"),
                className:
                  "px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity",
              },
              "Shop Serums"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: onOpenQuiz,
                className:
                  "px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity inline-flex items-center gap-1.5",
              },
              h("span", { className: "material-symbols-outlined text-title-md" }, "auto_awesome"),
              h("span", null, "Find Your Ritual")
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => setSelectedCategory("Skincare Kits"),
                className:
                  "px-gutter-lg py-gutter-sm rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary-container transition-colors",
              },
              "Explore Kits"
            )
          )
        ),
        h(
          "div",
          { className: "lg:col-span-6 h-72 lg:h-[390px]" },
          h(ProductImage, {
            src: HERO_IMAGE,
            fallback: HERO_FALLBACK,
            alt: "Botanica Luxe serum bottles and ceramic moisturizer jar on travertine stone",
            className: "w-full h-full object-cover",
          })
        )
      ),

      // Editorial Highlights
      h(
        "section",
        { className: "grid grid-cols-1 md:grid-cols-3 gap-gutter-md" },
        h(
          "div",
          {
            className:
              "rounded-lg bg-light-secondary-container p-gutter-lg flex flex-col justify-between gap-gutter-sm border border-light-outline-variant",
          },
          h(
            "div",
            null,
            h("span", { className: "font-label text-label-sm text-light-secondary uppercase" }, "Seasonal Offer"),
            h("h2", { className: "font-headline text-headline-md mt-1" }, "15% Off Routine Kits"),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant mt-1" },
              "Apply code ",
              h("strong", null, "GLOW15"),
              " in your shopping bag."
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setSelectedCategory("Skincare Kits"),
              className: "self-start font-label text-label-sm text-light-secondary underline",
            },
            "Browse Kits →"
          )
        ),
        h(
          "div",
          {
            className:
              "rounded-lg bg-light-primary-container p-gutter-lg flex flex-col justify-between gap-gutter-sm border border-light-outline-variant",
          },
          h(
            "div",
            null,
            h(
              "span",
              { className: "font-label text-label-sm text-light-on-primary-container uppercase" },
              "Barrier Care"
            ),
            h("h2", { className: "font-headline text-headline-md mt-1" }, "Ceramides & Gentle Cleansers"),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant mt-1" },
              "Fragrance-free essentials for sensitive & dry skin."
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setSelectedCategory("Moisturizers"),
              className: "self-start font-label text-label-sm text-light-primary underline",
            },
            "Shop Moisturizers →"
          )
        ),
        h(
          "div",
          {
            className:
              "rounded-lg bg-light-surface-container p-gutter-lg flex flex-col justify-between gap-gutter-sm border border-light-outline-variant",
          },
          h(
            "div",
            null,
            h(
              "span",
              { className: "font-label text-label-sm text-light-on-surface-variant uppercase" },
              "Daily UV Defense"
            ),
            h("h2", { className: "font-headline text-headline-md mt-1" }, "Zero-Cast Mineral SPF 50"),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant mt-1" },
              "Breathable broad-spectrum protection for humid climates."
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setSelectedCategory("Sunscreens"),
              className: "self-start font-label text-label-sm text-light-on-surface underline",
            },
            "Shop Sunscreens →"
          )
        )
      ),

      // Category & Filters Bar
      h(
        "section",
        { "aria-label": "Product Categories", className: "flex flex-col gap-gutter-sm" },
        h(
          "div",
          { className: "flex flex-wrap items-center justify-between gap-gutter-sm" },
          h(
            "div",
            { className: "flex items-baseline gap-gutter-sm" },
            h("h2", { className: "font-headline text-headline-lg" }, "Shop by Category"),
            h(
              "span",
              { className: "font-body text-body-sm text-light-on-surface-variant" },
              `${filteredProducts.length} of ${products.length} products`
            )
          ),
          h(
            "div",
            { className: "flex flex-wrap items-center gap-gutter-xs" },
            h(
              "select",
              {
                "aria-label": "Filter by skin type",
                value: selectedSkinType,
                onChange: (e) => setSelectedSkinType(e.target.value),
                className: "rounded-full border-light-outline bg-light-surface text-body-sm py-1.5 pl-3 pr-8",
              },
              SKIN_TYPES.map((st) => h("option", { key: st, value: st }, st === "All Skin Types" ? "Skin Type: All" : st))
            ),
            h(
              "select",
              {
                "aria-label": "Sort products",
                value: sortBy,
                onChange: (e) => setSortBy(e.target.value),
                className: "rounded-full border-light-outline bg-light-surface text-body-sm py-1.5 pl-3 pr-8",
              },
              h("option", { value: "featured" }, "Sort: Featured"),
              h("option", { value: "price-asc" }, "Price: Low to High"),
              h("option", { value: "price-desc" }, "Price: High to Low"),
              h("option", { value: "rating" }, "Top Rated"),
              h("option", { value: "newest" }, "New Arrivals")
            ),
            (selectedCategory !== "All" || selectedSkinType !== "All Skin Types" || searchQuery) &&
              h(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setSelectedCategory("All");
                    setSelectedSkinType("All Skin Types");
                    setSearchQuery("");
                    setSortBy("featured");
                  },
                  className: "px-3 py-1.5 rounded-full text-label-sm text-error hover:bg-light-surface-container",
                },
                "Clear Filters"
              )
          )
        ),
        h(
          "div",
          { className: "flex flex-wrap gap-gutter-xs" },
          CATEGORIES.map((cat) =>
            h(
              "button",
              {
                key: cat,
                type: "button",
                onClick: () => setSelectedCategory(cat),
                className: `px-gutter-md py-1.5 rounded-full font-label text-label-sm border transition-colors ${
                  selectedCategory === cat
                    ? "bg-light-primary text-light-on-primary border-light-primary"
                    : "bg-light-surface border-light-outline text-light-on-surface hover:border-light-primary"
                }`,
              },
              cat
            )
          )
        )
      ),

      // Catalog Grid
      filteredProducts.length === 0
        ? h(
            "section",
            {
              className:
                "rounded-xl bg-light-surface border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm",
            },
            h("span", { className: "material-symbols-outlined text-4xl text-light-on-surface-variant" }, "search_off"),
            h("h3", { className: "font-headline text-headline-md" }, "No matching formulations found"),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant" },
              "Try clearing your search query or switching back to all categories."
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  setSelectedCategory("All");
                  setSelectedSkinType("All Skin Types");
                  setSearchQuery("");
                },
                className: "mt-2 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
              },
              "Show All Formulations"
            )
          )
        : h(
            "section",
            {
              "aria-label": "Skincare Catalog",
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md",
            },
            filteredProducts.map((p) =>
              h(ProductCard, {
                key: p.id,
                product: p,
                isWished: wishlist.includes(p.id),
                onOpenPDP: onOpenPDP,
                onToggleWishlist: onToggleWishlist,
                onAddToCart: onAddToCart,
                onQuickView: onQuickView,
              })
            )
          ),

      // Reviews Section
      h(
        "section",
        { className: "rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md" },
        h(
          "div",
          { className: "flex flex-wrap items-center justify-between gap-2" },
          h(
            "div",
            null,
            h("h2", { className: "font-headline text-headline-lg" }, "Customer Experiences"),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant" },
              "Community feedback on texture, absorption, and daily wear."
            )
          )
        ),
        h(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-3 gap-gutter-md" },
          reviews.slice(0, 6).map((r) =>
            h(
              "article",
              {
                key: r.id,
                className:
                  "rounded-lg bg-light-background p-gutter-md border border-light-outline-variant flex flex-col gap-gutter-xs",
              },
              h(
                "div",
                { className: "flex items-center justify-between" },
                h("span", { className: "text-light-secondary font-label text-label-sm" }, "★".repeat(r.rating)),
                r.skinType &&
                  h(
                    "span",
                    { className: "font-label text-[11px] px-2 py-0.5 rounded-full bg-light-surface border border-light-outline-variant" },
                    r.skinType
                  )
              ),
              h("p", { className: "font-body text-body-md text-light-on-surface" }, `"${r.text}"`),
              h(
                "p",
                { className: "font-label text-label-sm text-light-on-surface-variant mt-auto pt-2" },
                `${r.author} • ${r.product}`
              )
            )
          )
        )
      )
    );
  }

  function ProductDetailView({
    product,
    products,
    pdpSize,
    setPdpSize,
    pdpQty,
    setPdpQty,
    isWished,
    reviews,
    onAddReview,
    onBack,
    onOpenPDP,
    onAddToCart,
    onBuyNow,
    onToggleWishlist,
  }) {
    const [revAuthor, setRevAuthor] = useState("");
    const [revRating, setRevRating] = useState(5);
    const [revText, setRevText] = useState("");

    if (!product) return null;

    const currentSize = pdpSize || product.sizes[0];
    const discountPct =
      product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const productReviews = reviews.filter(
      (r) => r.productId === product.id || r.product === product.name
    );

    const related = products
      .filter((p) => p.id !== product.id && p.category !== product.category)
      .slice(0, 4);

    const submitReview = (e) => {
      e.preventDefault();
      if (!revAuthor.trim() || !revText.trim()) return;
      onAddReview({
        productId: product.id,
        product: product.name,
        author: revAuthor.trim(),
        rating: Number(revRating),
        text: revText.trim(),
      });
      setRevAuthor("");
      setRevText("");
      setRevRating(5);
    };

    return h(
      "section",
      { className: "flex flex-col gap-gutter-lg animate-fade-up" },
      h(
        "button",
        {
          type: "button",
          onClick: onBack,
          className: "self-start inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline",
        },
        h("span", { className: "material-symbols-outlined text-title-md" }, "arrow_back"),
        h("span", null, "Back to Catalog")
      ),

      h(
        "div",
        {
          className:
            "grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl",
        },
        h(
          "div",
          { className: "lg:col-span-5 rounded-lg overflow-hidden bg-light-surface-container aspect-square relative" },
          h(ProductImage, {
            src: product.image,
            fallback: product.fallbackImage,
            alt: product.name,
            className: "w-full h-full object-cover",
          }),
          product.badge &&
            h(
              "span",
              {
                className:
                  "absolute top-4 left-4 px-3 py-1 rounded-full bg-light-surface/95 font-label text-label-sm shadow-sm",
              },
              product.badge
            )
        ),
        h(
          "div",
          { className: "lg:col-span-7 flex flex-col gap-gutter-md" },
          h(
            "div",
            null,
            h(
              "span",
              { className: "font-label text-label-sm text-light-secondary uppercase" },
              `${product.brand} • ${product.category}`
            ),
            h("h1", { className: "font-headline text-headline-lg mt-1" }, product.name),
            h(
              "div",
              { className: "flex flex-wrap items-center gap-gutter-sm mt-1" },
              h("span", { className: "text-light-secondary font-label text-label-lg" }, `★ ${product.rating}`),
              h(
                "span",
                { className: "font-body text-body-sm text-light-on-surface-variant" },
                `(${product.reviewsCount} ratings) • Skin Type: ${product.skinType}`
              )
            )
          ),
          h(
            "div",
            { className: "flex items-baseline gap-gutter-sm" },
            h("span", { className: "font-headline text-headline-lg" }, formatINR(product.price)),
            discountPct > 0 &&
              h(
                "span",
                { className: "font-body text-body-md line-through text-light-on-surface-variant" },
                formatINR(product.originalPrice)
              ),
            discountPct > 0 &&
              h(
                "span",
                {
                  className:
                    "px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm",
                },
                `Save ${discountPct}%`
              )
          ),
          h(
            "div",
            { className: "flex flex-col gap-gutter-xs" },
            h("span", { className: "font-label text-label-sm" }, "Available Sizes"),
            h(
              "div",
              { className: "flex flex-wrap gap-gutter-xs" },
              product.sizes.map((sz) =>
                h(
                  "button",
                  {
                    key: sz,
                    type: "button",
                    onClick: () => setPdpSize(sz),
                    className: `px-gutter-md py-1.5 rounded-full border font-label text-label-sm ${
                      currentSize === sz
                        ? "bg-light-primary text-light-on-primary border-light-primary"
                        : "border-light-outline"
                    }`,
                  },
                  sz
                )
              )
            )
          ),
          h(
            "div",
            { className: "flex flex-wrap items-center gap-gutter-sm pt-gutter-xs" },
            h(
              "div",
              { className: "inline-flex items-center rounded-full border border-light-outline px-2 py-1 gap-3" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setPdpQty(Math.max(1, pdpQty - 1)),
                  className: "w-7 h-7 rounded-full hover:bg-light-surface-container",
                },
                "-"
              ),
              h("span", { className: "font-label text-label-lg" }, pdpQty),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setPdpQty(pdpQty + 1),
                  className: "w-7 h-7 rounded-full hover:bg-light-surface-container",
                },
                "+"
              )
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => onAddToCart(product, pdpQty, currentSize),
                className:
                  "px-gutter-xl py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95",
              },
              "Add to Bag"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => onBuyNow(product, pdpQty, currentSize),
                className:
                  "px-gutter-xl py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary-container",
              },
              "Buy Now"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => onToggleWishlist(product.id),
                className:
                  "p-2.5 rounded-full border border-light-outline hover:border-light-primary",
                "aria-label": "Toggle wishlist",
              },
              h(
                "span",
                {
                  className: "material-symbols-outlined text-title-md",
                  style: isWished ? { fontVariationSettings: "'FILL' 1", color: "#BA1A1A" } : {},
                },
                "favorite"
              )
            )
          ),
          h(
            "div",
            { className: "grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant text-body-sm" },
            h(
              "div",
              null,
              h("h3", { className: "font-label text-label-lg mb-1" }, "Key Ingredients"),
              h("p", { className: "text-light-on-surface-variant" }, product.ingredients)
            ),
            h(
              "div",
              null,
              h("h3", { className: "font-label text-label-lg mb-1" }, "Cosmetic Benefits"),
              h("p", { className: "text-light-on-surface-variant" }, product.benefits)
            ),
            h(
              "div",
              null,
              h("h3", { className: "font-label text-label-lg mb-1" }, "How to Use"),
              h("p", { className: "text-light-on-surface-variant" }, product.howToUse)
            )
          )
        )
      ),

      // Product Reviews + Write a Review
      h(
        "div",
        { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg" },
        h(
          "div",
          { className: "lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md" },
          h("h2", { className: "font-headline text-headline-md" }, `Reviews (${productReviews.length})`),
          productReviews.length === 0
            ? h(
                "p",
                { className: "font-body text-body-sm text-light-on-surface-variant" },
                "Be the first to share your experience with this formulation."
              )
            : productReviews.map((r) =>
                h(
                  "div",
                  { key: r.id, className: "p-gutter-md rounded-lg bg-light-background border border-light-outline-variant" },
                  h(
                    "div",
                    { className: "flex items-center justify-between text-label-sm" },
                    h("span", { className: "text-light-secondary" }, "★".repeat(r.rating)),
                    h("span", { className: "text-light-on-surface-variant" }, r.date || "Recent")
                  ),
                  h("p", { className: "font-body text-body-md mt-1" }, `"${r.text}"`),
                  h("p", { className: "font-label text-label-sm text-light-on-surface-variant mt-1" }, r.author)
                )
              )
        ),
        h(
          "form",
          {
            onSubmit: submitReview,
            className: "lg:col-span-5 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-fit",
          },
          h("h3", { className: "font-headline text-headline-md" }, "Write a Review"),
          h("input", {
            required: true,
            placeholder: "Your Name",
            value: revAuthor,
            onChange: (e) => setRevAuthor(e.target.value),
            className: "rounded-DEFAULT border-light-outline text-body-sm",
          }),
          h(
            "select",
            {
              value: revRating,
              onChange: (e) => setRevRating(e.target.value),
              className: "rounded-DEFAULT border-light-outline text-body-sm",
            },
            [5, 4, 3, 2, 1].map((n) => h("option", { key: n, value: n }, `${n} Stars`))
          ),
          h("textarea", {
            required: true,
            rows: 3,
            placeholder: "Share texture, absorption, or results...",
            value: revText,
            onChange: (e) => setRevText(e.target.value),
            className: "rounded-DEFAULT border-light-outline text-body-sm",
          }),
          h(
            "button",
            {
              type: "submit",
              className: "py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
            },
            "Submit Review"
          )
        )
      ),

      // Related Products
      h(
        "div",
        { className: "flex flex-col gap-gutter-sm" },
        h("h2", { className: "font-headline text-headline-md" }, "Pair With Your Routine"),
        h(
          "div",
          { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md" },
          related.map((rp) =>
            h(
              "div",
              {
                key: rp.id,
                onClick: () => onOpenPDP(rp),
                className:
                  "rounded-lg bg-light-surface border border-light-outline-variant p-gutter-sm flex items-center gap-gutter-sm cursor-pointer hover:border-light-primary",
              },
              h(ProductImage, {
                src: rp.image,
                fallback: rp.fallbackImage,
                alt: rp.name,
                className: "w-16 h-16 rounded-DEFAULT object-cover shrink-0",
              }),
              h(
                "div",
                { className: "min-w-0" },
                h("span", { className: "font-label text-[11px] text-light-secondary" }, rp.category),
                h("h4", { className: "font-headline text-body-sm font-semibold truncate" }, rp.name),
                h("p", { className: "font-title text-label-sm font-bold" }, formatINR(rp.price))
              )
            )
          )
        )
      )
    );
  }

  function CartView({
    cart,
    cartTotals,
    couponInput,
    setCouponInput,
    appliedCoupon,
    setAppliedCoupon,
    handleApplyCoupon,
    updateCartQty,
    onContinueShopping,
    onProceedCheckout,
  }) {
    const freeShipRemaining = Math.max(0, 999 - cartTotals.subtotal);

    return h(
      "section",
      { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg animate-fade-up" },
      h(
        "div",
        {
          className:
            "lg:col-span-8 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md",
        },
        h(
          "div",
          { className: "flex flex-wrap items-center justify-between gap-2" },
          h(
            "h1",
            { className: "font-headline text-headline-lg" },
            `Shopping Bag (${cart.reduce((s, i) => s + i.qty, 0)})`
          ),
          h(
            "span",
            { className: "font-label text-label-sm text-light-primary" },
            freeShipRemaining === 0
              ? "Complimentary Shipping Unlocked"
              : `Add ${formatINR(freeShipRemaining)} for Free Shipping`
          )
        ),
        cart.length === 0
          ? h(
              "div",
              { className: "py-12 text-center flex flex-col items-center gap-gutter-md" },
              h("p", { className: "font-body text-body-md text-light-on-surface-variant" }, "Your skincare bag is empty."),
              h(
                "button",
                {
                  type: "button",
                  onClick: onContinueShopping,
                  className: "px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
                },
                "Continue Shopping"
              )
            )
          : h(
              "div",
              { className: "divide-y divide-light-outline-variant" },
              cart.map((item) =>
                h(
                  "div",
                  {
                    key: item.product.id + item.size,
                    className: "py-gutter-md flex flex-wrap sm:flex-nowrap items-center gap-gutter-md",
                  },
                  h(ProductImage, {
                    src: item.product.image,
                    fallback: item.product.fallbackImage,
                    alt: item.product.name,
                    className: "w-20 h-20 rounded-DEFAULT object-cover bg-light-surface-container shrink-0",
                  }),
                  h(
                    "div",
                    { className: "flex-1 min-w-0" },
                    h("p", { className: "font-label text-label-sm text-light-secondary" }, item.product.brand),
                    h("h3", { className: "font-headline text-title-md" }, item.product.name),
                    h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, `Size: ${item.size}`)
                  ),
                  h(
                    "div",
                    { className: "inline-flex items-center rounded-full border border-light-outline px-2 py-0.5 gap-2" },
                    h(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateCartQty(item.product.id, item.size, -1),
                        className: "w-6 h-6",
                      },
                      "-"
                    ),
                    h("span", { className: "font-label text-label-sm" }, item.qty),
                    h(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateCartQty(item.product.id, item.size, 1),
                        className: "w-6 h-6",
                      },
                      "+"
                    )
                  ),
                  h(
                    "div",
                    { className: "text-right min-w-[90px]" },
                    h("p", { className: "font-title text-title-md font-semibold" }, formatINR(item.product.price * item.qty)),
                    h(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateCartQty(item.product.id, item.size, -item.qty),
                        className: "font-body text-body-sm text-error underline",
                      },
                      "Remove"
                    )
                  )
                )
              )
            )
      ),
      h(
        "aside",
        {
          className:
            "lg:col-span-4 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-fit",
        },
        h("h2", { className: "font-headline text-headline-md" }, "Order Summary"),
        h(
          "div",
          { className: "flex gap-gutter-xs" },
          h("input", {
            type: "text",
            value: couponInput,
            onChange: (e) => setCouponInput(e.target.value),
            placeholder: "Coupon (GLOW15)",
            className: "flex-1 rounded-full border border-light-outline px-gutter-md py-1.5 text-body-sm",
          }),
          h(
            "button",
            {
              type: "button",
              onClick: handleApplyCoupon,
              className: "px-gutter-md py-1.5 rounded-full bg-light-surface-container font-label text-label-sm",
            },
            "Apply"
          )
        ),
        h(
          "div",
          { className: "flex flex-wrap gap-1.5" },
          Object.keys(COUPONS).map((code) =>
            h(
              "button",
              {
                key: code,
                type: "button",
                onClick: () => {
                  setCouponInput(code);
                  setAppliedCoupon(code);
                },
                className: `px-2.5 py-0.5 rounded-full border font-label text-[11px] ${
                  appliedCoupon === code
                    ? "bg-light-primary-container border-light-primary text-light-on-primary-container"
                    : "border-light-outline-variant text-light-on-surface-variant"
                }`,
              },
              code
            )
          )
        ),
        h(
          "dl",
          { className: "flex flex-col gap-gutter-xs text-body-sm border-t border-light-outline-variant pt-gutter-sm" },
          h("div", { className: "flex justify-between" }, h("dt", null, "Total MRP"), h("dd", null, formatINR(cartTotals.mrpTotal))),
          h(
            "div",
            { className: "flex justify-between text-success" },
            h("dt", null, "Product Discount"),
            h("dd", null, `-${formatINR(cartTotals.productDiscount)}`)
          ),
          cartTotals.couponDiscount > 0 &&
            h(
              "div",
              { className: "flex justify-between text-success" },
              h("dt", null, `Coupon (${appliedCoupon})`),
              h("dd", null, `-${formatINR(cartTotals.couponDiscount)}`)
            ),
          h(
            "div",
            { className: "flex justify-between" },
            h("dt", null, "Delivery Charges"),
            h("dd", null, cartTotals.delivery === 0 ? "FREE" : formatINR(cartTotals.delivery))
          ),
          h(
            "div",
            {
              className:
                "flex justify-between font-title text-title-md font-bold pt-gutter-xs border-t border-light-outline-variant",
            },
            h("dt", null, "Final Total"),
            h("dd", null, formatINR(cartTotals.finalTotal))
          )
        ),
        h(
          "button",
          {
            type: "button",
            disabled: cart.length === 0,
            onClick: onProceedCheckout,
            className:
              "w-full py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg disabled:opacity-50",
          },
          "Proceed to Checkout"
        )
      )
    );
  }

  function CheckoutView({ cart, cartTotals, checkoutForm, setCheckoutForm, onPlaceOrder }) {
    return h(
      "section",
      { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg animate-fade-up" },
      h(
        "form",
        {
          onSubmit: onPlaceOrder,
          className:
            "lg:col-span-8 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md",
        },
        h(
          "div",
          { className: "flex flex-wrap items-center justify-between gap-2" },
          h("h1", { className: "font-headline text-headline-lg" }, "Checkout & Delivery"),
          h(
            "span",
            {
              className:
                "px-gutter-sm py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm",
            },
            "Interactive Payment Demo"
          )
        ),
        h(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-2 gap-gutter-md" },
          h(
            "label",
            { className: "flex flex-col gap-1" },
            h("span", { className: "font-label text-label-sm" }, "Full Name"),
            h("input", {
              required: true,
              value: checkoutForm.fullName,
              onChange: (e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value }),
              className: "rounded-DEFAULT border-light-outline",
            })
          ),
          h(
            "label",
            { className: "flex flex-col gap-1" },
            h("span", { className: "font-label text-label-sm" }, "Mobile Number"),
            h("input", {
              required: true,
              value: checkoutForm.mobile,
              onChange: (e) => setCheckoutForm({ ...checkoutForm, mobile: e.target.value }),
              className: "rounded-DEFAULT border-light-outline",
            })
          ),
          h(
            "label",
            { className: "flex flex-col gap-1 md:col-span-2" },
            h("span", { className: "font-label text-label-sm" }, "Email Address"),
            h("input", {
              required: true,
              type: "email",
              value: checkoutForm.email,
              onChange: (e) => setCheckoutForm({ ...checkoutForm, email: e.target.value }),
              className: "rounded-DEFAULT border-light-outline",
            })
          ),
          h(
            "label",
            { className: "flex flex-col gap-1 md:col-span-2" },
            h("span", { className: "font-label text-label-sm" }, "Delivery Address"),
            h("input", {
              required: true,
              value: checkoutForm.address,
              onChange: (e) => setCheckoutForm({ ...checkoutForm, address: e.target.value }),
              className: "rounded-DEFAULT border-light-outline",
            })
          ),
          h(
            "label",
            { className: "flex flex-col gap-1" },
            h("span", { className: "font-label text-label-sm" }, "City"),
            h("input", {
              required: true,
              value: checkoutForm.city,
              onChange: (e) => setCheckoutForm({ ...checkoutForm, city: e.target.value }),
              className: "rounded-DEFAULT border-light-outline",
            })
          ),
          h(
            "label",
            { className: "flex flex-col gap-1" },
            h("span", { className: "font-label text-label-sm" }, "PIN Code"),
            h("input", {
              required: true,
              value: checkoutForm.pin,
              onChange: (e) => setCheckoutForm({ ...checkoutForm, pin: e.target.value }),
              className: "rounded-DEFAULT border-light-outline",
            })
          )
        ),
        h(
          "div",
          { className: "pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm" },
          h(
            "h2",
            { className: "font-headline text-headline-md" },
            "Payment Method (Simulated Demo — No Real Card Data Collected)"
          ),
          h(
            "div",
            { className: "grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs" },
            ["UPI", "Credit/Debit Card", "Net Banking", "Cash on Delivery"].map((pm) =>
              h(
                "button",
                {
                  key: pm,
                  type: "button",
                  onClick: () => setCheckoutForm({ ...checkoutForm, paymentMethod: pm }),
                  className: `py-2 px-2 rounded-DEFAULT border font-label text-label-sm ${
                    checkoutForm.paymentMethod === pm
                      ? "bg-light-primary text-light-on-primary border-light-primary"
                      : "border-light-outline"
                  }`,
                },
                pm
              )
            )
          ),
          checkoutForm.paymentMethod === "UPI" &&
            h(
              "div",
              { className: "p-gutter-sm rounded-DEFAULT bg-light-background border border-light-outline-variant text-body-sm" },
              "Demo UPI ID: ",
              h("strong", null, "priya@okbotanica"),
              " — Instant simulated approval."
            ),
          checkoutForm.paymentMethod === "Net Banking" &&
            h(
              "select",
              { className: "rounded-DEFAULT border-light-outline text-body-sm max-w-xs" },
              h("option", null, "HDFC Bank (Demo)"),
              h("option", null, "ICICI Bank (Demo)"),
              h("option", null, "State Bank of India (Demo)")
            )
        ),
        h(
          "button",
          {
            type: "submit",
            disabled: cart.length === 0,
            className:
              "w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg mt-2 disabled:opacity-50",
          },
          `Place Demo Order • ${formatINR(cartTotals.finalTotal)}`
        )
      ),
      h(
        "aside",
        {
          className:
            "lg:col-span-4 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg h-fit flex flex-col gap-gutter-sm",
        },
        h("h2", { className: "font-headline text-headline-md" }, `Items (${cart.length})`),
        cart.map((c) =>
          h(
            "div",
            { key: c.product.id + c.size, className: "flex justify-between text-body-sm gap-2" },
            h("span", null, `${c.product.name} (${c.size}) × ${c.qty}`),
            h("span", { className: "font-medium shrink-0" }, formatINR(c.product.price * c.qty))
          )
        ),
        h(
          "div",
          { className: "border-t border-light-outline-variant pt-2 flex justify-between font-title text-title-md font-bold" },
          h("span", null, "Total Payable"),
          h("span", null, formatINR(cartTotals.finalTotal))
        )
      )
    );
  }

  function TrackingView({ orders, trackedOrder, setActiveOrderId }) {
    if (!trackedOrder) return null;

    return h(
      "section",
      {
        className:
          "bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg animate-fade-up",
      },
      h(
        "div",
        { className: "flex flex-wrap items-center justify-between gap-gutter-md" },
        h(
          "div",
          null,
          h("h1", { className: "font-headline text-headline-lg" }, "Order Tracking & Invoice"),
          h(
            "p",
            { className: "font-body text-body-sm text-light-on-surface-variant" },
            "Order ID: ",
            h("strong", null, trackedOrder.id),
            ` • Placed ${trackedOrder.date} • Payment: ${trackedOrder.paymentStatus}`
          )
        ),
        h(
          "div",
          { className: "flex items-center gap-2 no-print" },
          h(
            "select",
            {
              value: trackedOrder.id,
              onChange: (e) => setActiveOrderId(e.target.value),
              className: "rounded-full border-light-outline text-body-sm px-gutter-md py-1.5",
            },
            orders.map((o) =>
              h("option", { key: o.id, value: o.id }, `${o.id} (${ORDER_STEPS[o.statusStep]})`)
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => window.print(),
              className:
                "inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-light-outline font-label text-label-sm hover:border-light-primary",
            },
            h("span", { className: "material-symbols-outlined text-sm" }, "print"),
            h("span", null, "Print")
          )
        )
      ),

      h(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-5 gap-gutter-sm" },
        ORDER_STEPS.map((step, idx) => {
          const done = idx <= trackedOrder.statusStep;
          return h(
            "div",
            {
              key: step,
              className: `p-gutter-md rounded-lg border ${
                done
                  ? "bg-light-primary-container border-light-primary"
                  : "bg-light-background border-light-outline-variant"
              }`,
            },
            h(
              "div",
              { className: "flex items-center gap-2" },
              h(
                "span",
                {
                  className: `material-symbols-outlined text-title-md ${
                    done ? "text-light-primary" : "text-light-on-surface-variant"
                  }`,
                },
                done ? "check_circle" : "radio_button_unchecked"
              ),
              h("span", { className: "font-label text-label-sm" }, step)
            )
          );
        })
      ),

      h(
        "div",
        {
          className:
            "grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant",
        },
        h(
          "div",
          null,
          h("h3", { className: "font-label text-label-lg" }, "Ordered Items"),
          h(
            "ul",
            { className: "text-body-sm text-light-on-surface-variant mt-1 space-y-1" },
            trackedOrder.items.map((it, idx) =>
              h("li", { key: idx }, `${it.name} × ${it.qty} — ${formatINR(it.price * it.qty)}`)
            )
          ),
          h(
            "p",
            { className: "font-title text-title-md font-bold mt-2" },
            `Total: ${formatINR(trackedOrder.total)}`
          )
        ),
        h(
          "div",
          null,
          h("h3", { className: "font-label text-label-lg" }, "Delivery Details"),
          h("p", { className: "text-body-sm text-light-on-surface-variant mt-1" }, trackedOrder.customer),
          h(
            "p",
            { className: "text-body-sm text-light-on-surface-variant" },
            trackedOrder.address || "42, Indiranagar 12th Main, Bengaluru - 560038"
          )
        ),
        h(
          "div",
          { className: "md:text-right" },
          h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, "Estimated Delivery"),
          h("p", { className: "font-headline text-headline-md text-light-primary" }, trackedOrder.estimatedDelivery)
        )
      )
    );
  }

  function AccountView({
    user,
    setUser,
    authTab,
    setAuthTab,
    accountTab,
    setAccountTab,
    skinProfile,
    checkoutForm,
    setCheckoutForm,
    products,
    wishlist,
    orders,
    onAddToCart,
    onToggleWishlist,
    onTrackOrder,
    onOpenQuiz,
    showToast,
  }) {
    const [loginName, setLoginName] = useState(user.name);
    const [loginEmail, setLoginEmail] = useState(user.email);

    const handleAuthSubmit = (e) => {
      e.preventDefault();
      if (authTab === "forgot") {
        showToast("Demo reset instructions sent to " + loginEmail);
        setAuthTab("login");
        return;
      }
      setUser({
        name: loginName.trim() || "Priya Sharma",
        email: loginEmail.trim() || "priya.sharma@example.com",
        loggedIn: true,
      });
      showToast(authTab === "register" ? "Account created (Demo)" : "Signed in to Botanica Luxe");
    };

    return h(
      "section",
      {
        className:
          "bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg animate-fade-up",
      },
      !user.loggedIn
        ? h(
            "form",
            { onSubmit: handleAuthSubmit, className: "max-w-md mx-auto w-full flex flex-col gap-gutter-md" },
            h(
              "div",
              { className: "flex gap-2 border-b border-light-outline-variant pb-2" },
              ["login", "register", "forgot"].map((t) =>
                h(
                  "button",
                  {
                    key: t,
                    type: "button",
                    onClick: () => setAuthTab(t),
                    className: `px-3 py-1 rounded-full font-label text-label-sm capitalize ${
                      authTab === t ? "bg-light-primary text-light-on-primary" : ""
                    }`,
                  },
                  t === "forgot" ? "Forgot Password" : t
                )
              )
            ),
            h("h2", { className: "font-headline text-headline-lg capitalize" }, `${authTab} (Demo Account)`),
            authTab === "register" &&
              h("input", {
                required: true,
                value: loginName,
                onChange: (e) => setLoginName(e.target.value),
                className: "rounded-DEFAULT border-light-outline",
                placeholder: "Full Name",
              }),
            h("input", {
              required: true,
              type: "email",
              value: loginEmail,
              onChange: (e) => setLoginEmail(e.target.value),
              className: "rounded-DEFAULT border-light-outline",
              placeholder: "Email",
            }),
            authTab !== "forgot" &&
              h("input", {
                type: "password",
                defaultValue: "••••••••",
                className: "rounded-DEFAULT border-light-outline",
                placeholder: "Password",
              }),
            h(
              "button",
              {
                type: "submit",
                className: "py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg",
              },
              authTab === "forgot" ? "Send Reset Link" : "Continue"
            )
          )
        : h(
            React.Fragment,
            null,
            h(
              "div",
              {
                className:
                  "flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md",
              },
              h(
                "div",
                null,
                h("h1", { className: "font-headline text-headline-lg" }, user.name),
                h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, user.email)
              ),
              h(
                "div",
                { className: "flex flex-wrap gap-2" },
                ["profile", "addresses", "wishlist", "orders"].map((tab) =>
                  h(
                    "button",
                    {
                      key: tab,
                      type: "button",
                      onClick: () => setAccountTab(tab),
                      className: `px-gutter-md py-1.5 rounded-full font-label text-label-sm capitalize ${
                        accountTab === tab
                          ? "bg-light-primary text-light-on-primary"
                          : "bg-light-surface-container"
                      }`,
                    },
                    tab
                  )
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => setUser({ ...user, loggedIn: false }),
                    className: "px-gutter-md py-1.5 rounded-full border border-error text-error font-label text-label-sm",
                  },
                  "Logout"
                )
              )
            ),

            accountTab === "profile" &&
              h(
                "div",
                { className: "grid grid-cols-1 md:grid-cols-2 gap-gutter-md" },
                h(
                  "div",
                  { className: "p-gutter-md rounded-lg bg-light-background border border-light-outline-variant" },
                  h("p", { className: "font-label text-label-sm text-light-secondary uppercase" }, "Membership"),
                  h("p", { className: "font-headline text-headline-md mt-1" }, "Sage Botanical Club"),
                  h(
                    "p",
                    { className: "font-body text-body-sm text-light-on-surface-variant mt-1" },
                    `${orders.length} Orders • Free shipping unlocked above ₹999`
                  )
                ),
                h(
                  "div",
                  { className: "p-gutter-md rounded-lg bg-light-primary-container border border-light-outline-variant flex items-center justify-between gap-4" },
                  h(
                    "div",
                    null,
                    h("p", { className: "font-label text-label-sm uppercase" }, "Saved Skin Profile"),
                    h("p", { className: "font-headline text-headline-md mt-1" }, skinProfile)
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      onClick: onOpenQuiz,
                      className: "px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0",
                    },
                    "Update Quiz"
                  )
                )
              ),

            accountTab === "addresses" &&
              h(
                "div",
                { className: "p-gutter-md rounded-lg bg-light-background border border-light-outline-variant max-w-lg flex flex-col gap-2" },
                h("p", { className: "font-label text-label-lg" }, "Primary Delivery Address"),
                h("input", {
                  value: checkoutForm.address,
                  onChange: (e) => setCheckoutForm({ ...checkoutForm, address: e.target.value }),
                  className: "rounded-DEFAULT border-light-outline text-body-sm",
                }),
                h(
                  "div",
                  { className: "grid grid-cols-2 gap-2" },
                  h("input", {
                    value: checkoutForm.city,
                    onChange: (e) => setCheckoutForm({ ...checkoutForm, city: e.target.value }),
                    className: "rounded-DEFAULT border-light-outline text-body-sm",
                  }),
                  h("input", {
                    value: checkoutForm.pin,
                    onChange: (e) => setCheckoutForm({ ...checkoutForm, pin: e.target.value }),
                    className: "rounded-DEFAULT border-light-outline text-body-sm",
                  })
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => showToast("Primary address saved"),
                    className: "self-start px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
                  },
                  "Save Address"
                )
              ),

            accountTab === "wishlist" &&
              (products.filter((p) => wishlist.includes(p.id)).length === 0
                ? h(
                    "p",
                    { className: "font-body text-body-md text-light-on-surface-variant" },
                    "Your wishlist is currently empty. Tap the heart icon on any product to save it."
                  )
                : h(
                    "div",
                    { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md" },
                    products
                      .filter((p) => wishlist.includes(p.id))
                      .map((p) =>
                        h(
                          "div",
                          {
                            key: p.id,
                            className:
                              "p-gutter-md rounded-lg border border-light-outline-variant flex items-center justify-between gap-2",
                          },
                          h(
                            "div",
                            { className: "flex items-center gap-3 min-w-0" },
                            h(ProductImage, {
                              src: p.image,
                              fallback: p.fallbackImage,
                              alt: p.name,
                              className: "w-12 h-12 rounded-DEFAULT object-cover shrink-0",
                            }),
                            h(
                              "div",
                              { className: "min-w-0" },
                              h("p", { className: "font-label text-label-lg truncate" }, p.name),
                              h("p", { className: "font-body text-body-sm" }, formatINR(p.price))
                            )
                          ),
                          h(
                            "div",
                            { className: "flex items-center gap-1.5 shrink-0" },
                            h(
                              "button",
                              {
                                type: "button",
                                onClick: () => onAddToCart(p, 1, p.sizes[0]),
                                className:
                                  "px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
                              },
                              "Add"
                            ),
                            h(
                              "button",
                              {
                                type: "button",
                                "aria-label": "Remove from wishlist",
                                onClick: () => onToggleWishlist(p.id),
                                className: "p-1 text-error",
                              },
                              h("span", { className: "material-symbols-outlined text-sm" }, "close")
                            )
                          )
                        )
                      )
                  )),

            accountTab === "orders" &&
              h(
                "div",
                { className: "flex flex-col gap-2" },
                orders.map((o) =>
                  h(
                    "div",
                    {
                      key: o.id,
                      className:
                        "p-gutter-md rounded-lg border border-light-outline-variant flex flex-wrap items-center justify-between gap-2",
                    },
                    h(
                      "div",
                      null,
                      h("p", { className: "font-label text-label-lg" }, `${o.id} • ${o.date}`),
                      h(
                        "p",
                        { className: "font-body text-body-sm text-light-on-surface-variant" },
                        `${ORDER_STEPS[o.statusStep]} • ${formatINR(o.total)}`
                      )
                    ),
                    h(
                      "button",
                      {
                        type: "button",
                        onClick: () => onTrackOrder(o.id),
                        className: "font-label text-label-sm text-light-primary underline",
                      },
                      "Track Order"
                    )
                  )
                )
              )
          )
    );
  }

  function AdminView({
    products,
    setProducts,
    orders,
    setOrders,
    adminTab,
    setAdminTab,
    newProd,
    setNewProd,
    editingProdId,
    setEditingProdId,
    handleSaveProduct,
    onResetDemo,
    showToast,
  }) {
    const [invSearch, setInvSearch] = useState("");
    const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
    const lowStockCount = products.filter((p) => p.stock <= 15).length;

    const filteredInventory = products.filter(
      (p) =>
        !invSearch.trim() ||
        p.name.toLowerCase().includes(invSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(invSearch.toLowerCase())
    );

    return h(
      "section",
      { className: "flex flex-col gap-gutter-lg animate-fade-up" },
      h(
        "div",
        { className: "flex flex-wrap items-center justify-between gap-gutter-sm" },
        h(
          "div",
          null,
          h("h1", { className: "font-headline text-headline-lg" }, "Admin Storefront Operations"),
          h(
            "p",
            { className: "font-body text-body-sm text-light-on-surface-variant" },
            "Manage catalog inventory, order fulfillment statuses, and sales analytics."
          )
        ),
        h(
          "div",
          { className: "flex flex-wrap items-center gap-2" },
          ["overview", "products", "orders", "customers"].map((t) =>
            h(
              "button",
              {
                key: t,
                type: "button",
                onClick: () => setAdminTab(t),
                className: `px-gutter-md py-1.5 rounded-full font-label text-label-sm capitalize ${
                  adminTab === t
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface border border-light-outline"
                }`,
              },
              t
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: onResetDemo,
              className:
                "px-3 py-1.5 rounded-full border border-light-outline text-label-sm text-light-on-surface-variant hover:border-error hover:text-error",
            },
            "Reset Demo Data"
          )
        )
      ),

      // KPIs
      h(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md" },
        h(
          "div",
          { className: "bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg" },
          h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, "Total Sales"),
          h("p", { className: "font-headline text-headline-lg mt-1" }, formatINR(totalRevenue + 148200))
        ),
        h(
          "div",
          { className: "bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg" },
          h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, "Total Orders"),
          h("p", { className: "font-headline text-headline-lg mt-1" }, orders.length + 126)
        ),
        h(
          "div",
          { className: "bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg" },
          h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, "Total Customers"),
          h("p", { className: "font-headline text-headline-lg mt-1" }, 842)
        ),
        h(
          "div",
          { className: "bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg" },
          h("p", { className: "font-body text-body-sm text-light-on-surface-variant" }, "Active Products"),
          h(
            "div",
            { className: "flex items-baseline justify-between mt-1" },
            h("p", { className: "font-headline text-headline-lg" }, products.length),
            lowStockCount > 0 &&
              h("span", { className: "font-label text-label-sm text-warning" }, `${lowStockCount} low stock`)
          )
        )
      ),

      adminTab === "overview" &&
        h(
          "div",
          { className: "bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg" },
          h("h2", { className: "font-headline text-headline-md mb-4" }, "Monthly Revenue Trend (INR)"),
          h(
            "svg",
            { viewBox: "0 0 600 165", className: "w-full h-44" },
            [
              { m: "Jul", v: 24000, x: 40 },
              { m: "Aug", v: 29500, x: 130 },
              { m: "Sep", v: 33200, x: 220 },
              { m: "Oct", v: 38900, x: 310 },
              { m: "Nov", v: 46500, x: 400 },
              { m: "Dec", v: 51200 + totalRevenue, x: 490 },
            ].map((bar) => {
              const height = Math.min(110, (bar.v / 62000) * 110);
              return h(
                "g",
                { key: bar.m },
                h("rect", { x: bar.x, y: 125 - height, width: "48", height: height, rx: "6", fill: "#3E4A39" }),
                h(
                  "text",
                  { x: bar.x + 24, y: 118 - height, textAnchor: "middle", fontSize: "10", fill: "#474743" },
                  `₹${Math.round(bar.v / 1000)}k`
                ),
                h(
                  "text",
                  { x: bar.x + 24, y: "145", textAnchor: "middle", fontSize: "11", fill: "#474743" },
                  bar.m
                )
              );
            })
          )
        ),

      adminTab === "products" &&
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg" },
          h(
            "form",
            {
              onSubmit: handleSaveProduct,
              className:
                "lg:col-span-4 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-fit",
            },
            h(
              "h2",
              { className: "font-headline text-headline-md" },
              editingProdId ? "Edit Product" : "Add New Product"
            ),
            h("input", {
              required: true,
              placeholder: "Product Name",
              value: newProd.name,
              onChange: (e) => setNewProd({ ...newProd, name: e.target.value }),
              className: "rounded-DEFAULT border-light-outline text-body-sm",
            }),
            h("input", {
              placeholder: "Brand",
              value: newProd.brand,
              onChange: (e) => setNewProd({ ...newProd, brand: e.target.value }),
              className: "rounded-DEFAULT border-light-outline text-body-sm",
            }),
            h(
              "select",
              {
                value: newProd.category,
                onChange: (e) => setNewProd({ ...newProd, category: e.target.value }),
                className: "rounded-DEFAULT border-light-outline text-body-sm",
              },
              CATEGORIES.filter((c) => c !== "All").map((c) => h("option", { key: c }, c))
            ),
            h(
              "div",
              { className: "grid grid-cols-3 gap-2" },
              h("input", {
                type: "number",
                placeholder: "Price",
                value: newProd.price,
                onChange: (e) => setNewProd({ ...newProd, price: e.target.value }),
                className: "rounded-DEFAULT border-light-outline text-body-sm",
              }),
              h("input", {
                type: "number",
                placeholder: "MRP",
                value: newProd.originalPrice,
                onChange: (e) => setNewProd({ ...newProd, originalPrice: e.target.value }),
                className: "rounded-DEFAULT border-light-outline text-body-sm",
              }),
              h("input", {
                type: "number",
                placeholder: "Stock",
                value: newProd.stock,
                onChange: (e) => setNewProd({ ...newProd, stock: e.target.value }),
                className: "rounded-DEFAULT border-light-outline text-body-sm",
              })
            ),
            h(
              "div",
              { className: "flex gap-2" },
              h(
                "button",
                {
                  type: "submit",
                  className: "flex-1 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
                },
                editingProdId ? "Update Product" : "Add Product"
              ),
              editingProdId &&
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setEditingProdId(null);
                      setNewProd({
                        name: "",
                        brand: "Botanica Luxe",
                        category: "Face Serums",
                        price: "899",
                        originalPrice: "1099",
                        stock: "25",
                      });
                    },
                    className: "px-4 py-2 rounded-full border border-light-outline font-label text-label-sm",
                  },
                  "Cancel"
                )
            )
          ),
          h(
            "div",
            {
              className:
                "lg:col-span-8 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg overflow-x-auto flex flex-col gap-gutter-sm",
            },
            h("input", {
              type: "search",
              value: invSearch,
              onChange: (e) => setInvSearch(e.target.value),
              placeholder: "Filter inventory by name or category...",
              className: "rounded-full border-light-outline text-body-sm px-4 py-1.5 max-w-sm",
            }),
            h(
              "table",
              { className: "w-full text-left text-body-sm" },
              h(
                "thead",
                null,
                h(
                  "tr",
                  { className: "border-b border-light-outline-variant" },
                  h("th", { className: "py-2" }, "Product"),
                  h("th", null, "Category"),
                  h("th", null, "Price"),
                  h("th", null, "Stock"),
                  h("th", { className: "text-right" }, "Actions")
                )
              ),
              h(
                "tbody",
                { className: "divide-y divide-light-outline-variant" },
                filteredInventory.map((p) =>
                  h(
                    "tr",
                    { key: p.id },
                    h("td", { className: "py-2 font-medium" }, p.name),
                    h("td", { className: "py-2" }, p.category),
                    h("td", { className: "py-2" }, formatINR(p.price)),
                    h(
                      "td",
                      { className: `py-2 ${p.stock <= 15 ? "text-warning font-semibold" : ""}` },
                      p.stock
                    ),
                    h(
                      "td",
                      { className: "py-2 text-right space-x-2" },
                      h(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setEditingProdId(p.id);
                            setNewProd({
                              name: p.name,
                              brand: p.brand,
                              category: p.category,
                              price: String(p.price),
                              originalPrice: String(p.originalPrice),
                              stock: String(p.stock),
                            });
                          },
                          className: "text-light-primary underline",
                        },
                        "Edit"
                      ),
                      h(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setProducts((prev) => prev.filter((x) => x.id !== p.id));
                            showToast(`Removed ${p.name}`);
                          },
                          className: "text-error underline",
                        },
                        "Delete"
                      )
                    )
                  )
                )
              )
            )
          )
        ),

      adminTab === "orders" &&
        h(
          "div",
          { className: "bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg overflow-x-auto" },
          h(
            "table",
            { className: "w-full text-left text-body-sm" },
            h(
              "thead",
              null,
              h(
                "tr",
                { className: "border-b border-light-outline-variant" },
                h("th", { className: "py-2" }, "Order ID"),
                h("th", null, "Customer"),
                h("th", null, "Date"),
                h("th", null, "Total"),
                h("th", null, "Status")
              )
            ),
            h(
              "tbody",
              { className: "divide-y divide-light-outline-variant" },
              orders.map((o) =>
                h(
                  "tr",
                  { key: o.id },
                  h("td", { className: "py-2 font-medium" }, o.id),
                  h("td", { className: "py-2" }, o.customer),
                  h("td", { className: "py-2" }, o.date),
                  h("td", { className: "py-2" }, formatINR(o.total)),
                  h(
                    "td",
                    { className: "py-2" },
                    h(
                      "select",
                      {
                        value: o.statusStep,
                        onChange: (e) => {
                          const step = Number(e.target.value);
                          setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, statusStep: step } : x)));
                          showToast(`Order ${o.id} updated to ${ORDER_STEPS[step]}`);
                        },
                        className: "rounded-DEFAULT border-light-outline text-body-sm py-1",
                      },
                      ORDER_STEPS.map((st, idx) => h("option", { key: st, value: idx }, st))
                    )
                  )
                )
              )
            )
          )
        ),

      adminTab === "customers" &&
        h(
          "div",
          { className: "bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm" },
          h("h2", { className: "font-headline text-headline-md" }, "Customer Directory"),
          Object.values(
            orders.reduce((acc, o) => {
              const key = o.email || o.customer;
              if (!acc[key]) {
                acc[key] = { name: o.customer, email: o.email, count: 0, spent: 0 };
              }
              acc[key].count += 1;
              acc[key].spent += o.total;
              return acc;
            }, {})
          ).map((c) =>
            h(
              "div",
              {
                key: c.email,
                className: "p-gutter-md rounded-lg bg-light-background border border-light-outline-variant flex flex-wrap justify-between gap-2",
              },
              h(
                "p",
                { className: "font-body text-body-md" },
                h("strong", null, c.name),
                ` — ${c.email}`
              ),
              h(
                "p",
                { className: "font-label text-label-sm text-light-primary" },
                `${c.count} Orders • Lifetime Value ${formatINR(c.spent)}`
              )
            )
          )
        )
    );
  }

  global.BotanicaViews = {
    HomeView,
    ProductDetailView,
    CartView,
    CheckoutView,
    TrackingView,
    AccountView,
    AdminView,
  };
})(window);
