// Botanica Luxe — Reusable UI Components
(function (global) {
  const h = React.createElement;
  const { useState, useEffect } = React;
  const { formatINR, QUIZ_QUESTIONS, createProductArtwork } = global.BotanicaData;

  function ProductImage({ src, fallback, alt, className, onClick }) {
    const [imgSrc, setImgSrc] = useState(src || fallback);

    useEffect(() => {
      setImgSrc(src || fallback);
    }, [src, fallback]);

    return h("img", {
      src: imgSrc,
      alt: alt,
      className: className,
      onClick: onClick,
      loading: "lazy",
      onError: () => {
        const nextFallback = fallback || createProductArtwork("BOTANICA", "SKINCARE");
        if (imgSrc !== nextFallback) {
          setImgSrc(nextFallback);
        }
      },
    });
  }

  function Header({
    view,
    setView,
    searchQuery,
    setSearchQuery,
    wishlistCount,
    cartCount,
    user,
    onOpenQuiz,
    onOpenCartDrawer,
    onOpenWishlist,
  }) {
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

    return h(
      "header",
      {
        className:
          "sticky top-0 z-40 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant",
      },
      h(
        "div",
        {
          className:
            "max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-sm sm:gap-gutter-md",
        },
        // Logo
        h(
          "a",
          {
            href: "#home",
            onClick: (e) => {
              e.preventDefault();
              setView("home");
            },
            className: "flex items-center gap-gutter-sm text-left shrink-0 group",
          },
          h(
            "div",
            {
              className:
                "w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center group-hover:scale-105 transition-transform",
            },
            h("span", { className: "material-symbols-outlined text-title-md" }, "spa")
          ),
          h(
            "div",
            { className: "flex flex-col" },
            h(
              "span",
              { className: "font-headline text-headline-md text-light-on-surface leading-none" },
              "Botanica Luxe"
            ),
            h(
              "span",
              { className: "hidden sm:inline font-label text-[10px] tracking-wider uppercase text-light-secondary mt-0.5" },
              "Clinical Botanicals"
            )
          )
        ),

        // Desktop Search
        h(
          "label",
          { className: "relative flex-1 max-w-md hidden md:flex items-center" },
          h(
            "span",
            {
              className:
                "material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md",
            },
            "search"
          ),
          h("input", {
            type: "search",
            value: searchQuery,
            onChange: (e) => {
              setSearchQuery(e.target.value);
              if (view !== "home") setView("home");
            },
            placeholder: "Search serums, sunscreens, cleansers, ingredients...",
            className:
              "w-full rounded-full bg-light-background border border-light-outline pl-10 pr-gutter-md py-1.5 text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary",
          })
        ),

        // Nav actions
        h(
          "div",
          { className: "flex items-center gap-1 sm:gap-gutter-sm" },
          h(
            "button",
            {
              type: "button",
              "aria-label": "Toggle mobile search",
              onClick: () => setMobileSearchOpen((v) => !v),
              className: "md:hidden p-2 rounded-full hover:bg-light-surface-container transition-colors",
            },
            h("span", { className: "material-symbols-outlined text-title-md" }, "search")
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setView("home"),
              className: `px-gutter-sm py-1.5 rounded-full font-label text-label-sm transition-colors ${
                view === "home"
                  ? "bg-light-surface-container text-light-on-surface"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`,
            },
            "Shop"
          ),
          h(
            "button",
            {
              type: "button",
              onClick: onOpenQuiz,
              className:
                "hidden sm:inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-full font-label text-label-sm text-light-secondary hover:bg-light-secondary-container transition-colors",
            },
            h("span", { className: "material-symbols-outlined text-sm" }, "auto_awesome"),
            h("span", null, "Skin Quiz")
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setView("tracking"),
              className: `hidden sm:inline-block px-gutter-sm py-1.5 rounded-full font-label text-label-sm transition-colors ${
                view === "tracking"
                  ? "bg-light-surface-container text-light-on-surface"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`,
            },
            "Track Order"
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setView("admin"),
              className: `px-gutter-sm py-1.5 rounded-full font-label text-label-sm border transition-colors ${
                view === "admin"
                  ? "bg-light-primary text-light-on-primary border-light-primary"
                  : "border-light-outline text-light-on-surface hover:border-light-primary"
              }`,
            },
            "Admin"
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Wishlist",
              onClick: onOpenWishlist,
              className:
                "relative p-2 rounded-full hover:bg-light-surface-container transition-colors",
            },
            h("span", { className: "material-symbols-outlined text-title-md" }, "favorite"),
            wishlistCount > 0 &&
              h(
                "span",
                {
                  className:
                    "absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-light-secondary text-light-on-secondary text-[10px] font-bold flex items-center justify-center",
                },
                wishlistCount
              )
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Shopping Bag",
              onClick: onOpenCartDrawer,
              className:
                "relative p-2 rounded-full hover:bg-light-surface-container transition-colors",
            },
            h("span", { className: "material-symbols-outlined text-title-md" }, "shopping_bag"),
            cartCount > 0 &&
              h(
                "span",
                {
                  className:
                    "absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-light-primary text-light-on-primary text-[10px] font-bold flex items-center justify-center",
                },
                cartCount
              )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setView("account"),
              className:
                "inline-flex items-center gap-1.5 pl-2 pr-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-primary-container transition-colors",
            },
            h("span", { className: "material-symbols-outlined text-title-md" }, "person"),
            h(
              "span",
              { className: "hidden sm:inline" },
              user.loggedIn ? user.name.split(" ")[0] : "Login"
            )
          )
        )
      ),

      // Mobile Search Row
      mobileSearchOpen &&
        h(
          "div",
          { className: "md:hidden px-gutter-md pb-gutter-sm border-t border-light-outline-variant pt-2" },
          h("input", {
            type: "search",
            value: searchQuery,
            onChange: (e) => {
              setSearchQuery(e.target.value);
              if (view !== "home") setView("home");
            },
            placeholder: "Search serums, sunscreens, cleansers...",
            className:
              "w-full rounded-full bg-light-background border border-light-outline px-gutter-md py-1.5 text-body-sm focus:border-light-primary",
          })
        )
    );
  }

  function ProductCard({ product, isWished, onOpenPDP, onToggleWishlist, onAddToCart, onQuickView }) {
    const discountPct =
      product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return h(
      "article",
      {
        className:
          "rounded-lg bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow",
      },
      h(
        "div",
        null,
        h(
          "div",
          { className: "relative aspect-square bg-light-surface-container overflow-hidden" },
          h(ProductImage, {
            src: product.image,
            fallback: product.fallbackImage,
            alt: product.name,
            onClick: () => onOpenPDP(product),
            className:
              "w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300",
          }),
          product.badge &&
            h(
              "span",
              {
                className:
                  "absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-light-surface/95 text-light-on-surface font-label text-label-sm shadow-sm",
              },
              product.badge
            ),
          h(
            "button",
            {
              type: "button",
              "aria-label": isWished ? "Remove from wishlist" : "Add to wishlist",
              onClick: () => onToggleWishlist(product.id),
              className:
                "absolute top-3 right-3 w-8 h-8 rounded-full bg-light-surface/95 flex items-center justify-center text-light-on-surface hover:text-error shadow-sm",
            },
            h(
              "span",
              {
                className: "material-symbols-outlined text-title-md",
                style: isWished ? { fontVariationSettings: "'FILL' 1", color: "#BA1A1A" } : {},
              },
              "favorite"
            )
          ),
          product.stock <= 15 &&
            h(
              "span",
              {
                className:
                  "absolute bottom-2.5 left-3 px-2 py-0.5 rounded-full bg-warning/90 text-on-warning font-label text-[11px]",
              },
              `Only ${product.stock} left`
            )
        ),
        h(
          "div",
          { className: "p-gutter-md flex flex-col gap-1" },
          h(
            "span",
            { className: "font-label text-label-sm text-light-secondary truncate" },
            `${product.brand} • ${product.category}`
          ),
          h(
            "h3",
            {
              onClick: () => onOpenPDP(product),
              title: product.name,
              className:
                "font-headline text-body-md font-semibold text-light-on-surface cursor-pointer hover:text-light-primary line-clamp-1",
            },
            product.name
          ),
          h(
            "div",
            { className: "flex items-center gap-1 text-body-sm text-light-on-surface-variant" },
            h("span", { className: "text-light-secondary font-semibold" }, `★ ${product.rating}`),
            h("span", null, `(${product.reviewsCount})`),
            h("span", { className: "ml-auto text-[11px] text-light-on-surface-variant" }, product.sizes[0])
          ),
          h(
            "div",
            { className: "flex items-baseline gap-gutter-xs mt-1" },
            h(
              "span",
              { className: "font-title text-title-md font-bold text-light-on-surface" },
              formatINR(product.price)
            ),
            discountPct > 0 &&
              h(
                "span",
                { className: "font-body text-body-sm line-through text-light-on-surface-variant" },
                formatINR(product.originalPrice)
              ),
            discountPct > 0 &&
              h("span", { className: "font-label text-label-sm text-success" }, `${discountPct}% off`)
          )
        )
      ),
      h(
        "div",
        { className: "p-gutter-md pt-0 flex items-center gap-gutter-xs" },
        h(
          "button",
          {
            type: "button",
            disabled: product.stock <= 0,
            onClick: () => onAddToCart(product, 1, product.sizes[0]),
            className:
              "flex-1 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 disabled:opacity-50",
          },
          product.stock > 0 ? "Add to Bag" : "Out of Stock"
        ),
        h(
          "button",
          {
            type: "button",
            onClick: () => onQuickView(product),
            className:
              "px-3 py-2 rounded-full border border-light-outline font-label text-label-sm hover:border-light-primary",
          },
          "Quick View"
        )
      )
    );
  }

  function QuickViewModal({ product, onClose, onOpenPDP, onAddToCart }) {
    const [chosenSize, setChosenSize] = useState(product ? product.sizes[0] : "");

    useEffect(() => {
      if (product) setChosenSize(product.sizes[0]);
    }, [product]);

    useEffect(() => {
      if (!product) return;
      const handleKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }, [product, onClose]);

    if (!product) return null;

    return h(
      "div",
      {
        className:
          "fixed inset-0 z-50 flex items-center justify-center bg-charcoal-text/60 backdrop-blur-sm p-gutter-md",
        onClick: onClose,
      },
      h(
        "div",
        {
          className:
            "bg-light-surface rounded-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md shadow-2xl animate-fade-up",
          onClick: (e) => e.stopPropagation(),
        },
        h(
          "div",
          { className: "flex justify-between items-center" },
          h(
            "span",
            { className: "font-label text-label-sm text-light-secondary uppercase" },
            `${product.brand} • ${product.category}`
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Close quick view",
              onClick: onClose,
              className: "p-1 rounded-full hover:bg-light-surface-container",
            },
            h("span", { className: "material-symbols-outlined" }, "close")
          )
        ),
        h(
          "div",
          { className: "flex flex-col sm:flex-row gap-gutter-md" },
          h(ProductImage, {
            src: product.image,
            fallback: product.fallbackImage,
            alt: product.name,
            className: "w-full sm:w-32 h-40 sm:h-32 rounded-DEFAULT object-cover bg-light-surface-container shrink-0",
          }),
          h(
            "div",
            { className: "flex flex-col gap-1.5" },
            h("h3", { className: "font-headline text-headline-md" }, product.name),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant" },
              product.benefits
            ),
            h(
              "p",
              { className: "font-body text-body-sm text-light-on-surface-variant" },
              h("strong", null, "Skin Type: "),
              product.skinType
            ),
            h(
              "div",
              { className: "flex items-center gap-2 mt-1" },
              h(
                "span",
                { className: "font-title text-title-md font-bold" },
                formatINR(product.price)
              ),
              h(
                "span",
                { className: "font-body text-body-sm line-through text-light-on-surface-variant" },
                formatINR(product.originalPrice)
              )
            )
          )
        ),
        product.sizes.length > 0 &&
          h(
            "div",
            { className: "flex items-center gap-2 flex-wrap" },
            h("span", { className: "font-label text-label-sm" }, "Size:"),
            product.sizes.map((sz) =>
              h(
                "button",
                {
                  key: sz,
                  type: "button",
                  onClick: () => setChosenSize(sz),
                  className: `px-3 py-1 rounded-full border font-label text-label-sm ${
                    chosenSize === sz
                      ? "bg-light-primary text-light-on-primary border-light-primary"
                      : "border-light-outline"
                  }`,
                },
                sz
              )
            )
          ),
        h(
          "div",
          { className: "flex gap-2 justify-end pt-2 border-t border-light-outline-variant" },
          h(
            "button",
            {
              type: "button",
              onClick: () => {
                onOpenPDP(product);
                onClose();
              },
              className:
                "px-4 py-2 rounded-full border border-light-outline font-label text-label-sm hover:border-light-primary",
            },
            "Full Details"
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => {
                onAddToCart(product, 1, chosenSize || product.sizes[0]);
                onClose();
              },
              className:
                "px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
            },
            "Add to Bag"
          )
        )
      )
    );
  }

  function CartDrawer({
    isOpen,
    onClose,
    cart,
    cartTotals,
    updateCartQty,
    onGoToCart,
    onGoToCheckout,
  }) {
    useEffect(() => {
      if (!isOpen) return;
      const handleKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const freeShipRemaining = Math.max(0, 999 - cartTotals.subtotal);
    const freeShipPct = Math.min(100, Math.round((cartTotals.subtotal / 999) * 100));

    return h(
      "div",
      {
        className: "fixed inset-0 z-50 flex justify-end bg-charcoal-text/50 backdrop-blur-sm",
        onClick: onClose,
      },
      h(
        "aside",
        {
          className:
            "bg-light-surface w-full max-w-md h-full flex flex-col shadow-2xl animate-drawer-right",
          onClick: (e) => e.stopPropagation(),
        },
        // Header
        h(
          "div",
          {
            className:
              "px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between",
          },
          h(
            "div",
            { className: "flex items-center gap-2" },
            h("span", { className: "material-symbols-outlined text-light-primary" }, "shopping_bag"),
            h(
              "h2",
              { className: "font-headline text-headline-md" },
              `Your Bag (${cart.reduce((s, i) => s + i.qty, 0)})`
            )
          ),
          h(
            "button",
            {
              type: "button",
              "aria-label": "Close shopping bag",
              onClick: onClose,
              className: "p-1.5 rounded-full hover:bg-light-surface-container",
            },
            h("span", { className: "material-symbols-outlined" }, "close")
          )
        ),

        // Free shipping meter
        h(
          "div",
          { className: "px-gutter-lg py-gutter-sm bg-light-background border-b border-light-outline-variant" },
          h(
            "p",
            { className: "font-body text-body-sm text-light-on-surface" },
            freeShipRemaining === 0
              ? "Complimentary shipping unlocked on your order!"
              : `Add ${formatINR(freeShipRemaining)} more for complimentary shipping`
          ),
          h(
            "div",
            { className: "w-full h-1.5 bg-light-outline-variant rounded-full mt-1.5 overflow-hidden" },
            h("div", {
              className: "h-full bg-light-primary transition-all duration-300",
              style: { width: `${freeShipPct}%` },
            })
          )
        ),

        // Items
        h(
          "div",
          { className: "flex-1 overflow-y-auto custom-scroll px-gutter-lg py-gutter-md flex flex-col gap-gutter-md" },
          cart.length === 0
            ? h(
                "div",
                { className: "py-16 text-center flex flex-col items-center gap-gutter-sm" },
                h(
                  "span",
                  { className: "material-symbols-outlined text-4xl text-light-on-surface-variant" },
                  "spa"
                ),
                h("p", { className: "font-body text-body-md text-light-on-surface-variant" }, "Your skincare bag is empty."),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className:
                      "mt-2 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
                  },
                  "Browse Formulations"
                )
              )
            : cart.map((item) =>
                h(
                  "div",
                  {
                    key: item.product.id + item.size,
                    className: "flex gap-gutter-sm pb-gutter-md border-b border-light-outline-variant",
                  },
                  h(ProductImage, {
                    src: item.product.image,
                    fallback: item.product.fallbackImage,
                    alt: item.product.name,
                    className: "w-16 h-16 rounded-DEFAULT object-cover bg-light-surface-container shrink-0",
                  }),
                  h(
                    "div",
                    { className: "flex-1 min-w-0" },
                    h(
                      "p",
                      { className: "font-label text-[11px] text-light-secondary" },
                      item.product.brand
                    ),
                    h(
                      "h4",
                      { className: "font-headline text-body-md font-semibold truncate" },
                      item.product.name
                    ),
                    h(
                      "p",
                      { className: "font-body text-body-sm text-light-on-surface-variant" },
                      `Size: ${item.size}`
                    ),
                    h(
                      "div",
                      { className: "flex items-center justify-between mt-2" },
                      h(
                        "div",
                        { className: "inline-flex items-center rounded-full border border-light-outline px-2 py-0.5 gap-2" },
                        h(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateCartQty(item.product.id, item.size, -1),
                            className: "w-5 h-5 text-sm",
                          },
                          "-"
                        ),
                        h("span", { className: "font-label text-label-sm" }, item.qty),
                        h(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateCartQty(item.product.id, item.size, 1),
                            className: "w-5 h-5 text-sm",
                          },
                          "+"
                        )
                      ),
                      h(
                        "span",
                        { className: "font-title text-label-lg font-bold" },
                        formatINR(item.product.price * item.qty)
                      )
                    )
                  )
                )
              )
        ),

        // Footer
        cart.length > 0 &&
          h(
            "div",
            { className: "p-gutter-lg border-t border-light-outline-variant bg-light-background flex flex-col gap-gutter-sm" },
            h(
              "div",
              { className: "flex justify-between font-title text-title-md font-bold" },
              h("span", null, "Subtotal"),
              h("span", null, formatINR(cartTotals.subtotal))
            ),
            h(
              "div",
              { className: "grid grid-cols-2 gap-2" },
              h(
                "button",
                {
                  type: "button",
                  onClick: onGoToCart,
                  className:
                    "py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary-container",
                },
                "View Full Bag"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: onGoToCheckout,
                  className:
                    "py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm",
                },
                "Checkout"
              )
            )
          )
      )
    );
  }

  function SkinQuizModal({ isOpen, onClose, products, onSaveProfile, onAddRoutineToCart, onOpenPDP }) {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({ skinType: "", concern: "", climate: "" });

    useEffect(() => {
      if (isOpen) {
        setStep(0);
      }
    }, [isOpen]);

    if (!isOpen) return null;

    const currentQ = QUIZ_QUESTIONS[step];
    const isComplete = step >= QUIZ_QUESTIONS.length;

    const pickOption = (field, val) => {
      const updated = { ...answers, [field]: val };
      setAnswers(updated);
      if (step + 1 >= QUIZ_QUESTIONS.length) {
        onSaveProfile(`${updated.skinType} • Focus: ${updated.concern}`);
      }
      setStep((s) => s + 1);
    };

    // Build personalized 4-step routine
    const getRecommendedRoutine = () => {
      const cleanser = products.find((p) => p.category === "Face Wash") || products[0];
      const serum =
        products.find(
          (p) =>
            (p.category === "Face Serums" || p.category === "Anti-Acne Products") &&
            p.concerns &&
            p.concerns.includes(answers.concern)
        ) ||
        products.find((p) => p.category === "Face Serums") ||
        products[1];
      const moisturizer =
        answers.climate === "gel"
          ? products.find((p) => p.id === "p14") || products.find((p) => p.category === "Moisturizers")
          : products.find((p) => p.id === "p3") || products.find((p) => p.category === "Moisturizers");
      const sunscreen = products.find((p) => p.category === "Sunscreens") || products[3];
      return [cleanser, serum, moisturizer, sunscreen].filter(Boolean);
    };

    const routine = isComplete ? getRecommendedRoutine() : [];
    const routineTotal = routine.reduce((s, p) => s + p.price, 0);

    return h(
      "div",
      {
        className:
          "fixed inset-0 z-50 flex items-center justify-center bg-charcoal-text/60 backdrop-blur-sm p-gutter-md",
        onClick: onClose,
      },
      h(
        "div",
        {
          className:
            "bg-light-surface rounded-xl max-w-2xl w-full p-gutter-xl flex flex-col gap-gutter-md shadow-2xl animate-fade-up max-h-[90vh] overflow-y-auto custom-scroll",
          onClick: (e) => e.stopPropagation(),
        },
        h(
          "div",
          { className: "flex items-center justify-between" },
          h(
            "div",
            null,
            h(
              "span",
              { className: "font-label text-label-sm text-light-secondary uppercase" },
              isComplete ? "Your Personalized Ritual" : `Skin Diagnostic • Step ${step + 1} of ${QUIZ_QUESTIONS.length}`
            ),
            h(
              "h2",
              { className: "font-headline text-headline-lg mt-0.5" },
              isComplete ? `${answers.skinType} Skin Routine` : currentQ.title
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "p-1.5 rounded-full hover:bg-light-surface-container",
            },
            h("span", { className: "material-symbols-outlined" }, "close")
          )
        ),

        !isComplete
          ? h(
              "div",
              { className: "grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-2" },
              currentQ.options.map((opt) =>
                h(
                  "button",
                  {
                    key: opt.value,
                    type: "button",
                    onClick: () => pickOption(currentQ.id, opt.value),
                    className:
                      "p-gutter-md rounded-lg border border-light-outline bg-light-background text-left hover:border-light-primary hover:bg-light-primary-container transition-colors flex items-center justify-between",
                  },
                  h("span", { className: "font-label text-label-lg" }, opt.label),
                  h("span", { className: "material-symbols-outlined text-light-primary" }, "arrow_forward")
                )
              )
            )
          : h(
              "div",
              { className: "flex flex-col gap-gutter-md" },
              h(
                "p",
                { className: "font-body text-body-sm text-light-on-surface-variant" },
                `Curated for ${answers.skinType.toLowerCase()} skin targeting ${answers.concern.toLowerCase()}. Saved to your Account Skin Profile.`
              ),
              h(
                "div",
                { className: "grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm" },
                routine.map((p, idx) =>
                  h(
                    "div",
                    {
                      key: p.id,
                      onClick: () => {
                        onOpenPDP(p);
                        onClose();
                      },
                      className:
                        "p-gutter-sm rounded-lg border border-light-outline-variant bg-light-background flex items-center gap-gutter-sm cursor-pointer hover:border-light-primary",
                    },
                    h(ProductImage, {
                      src: p.image,
                      fallback: p.fallbackImage,
                      alt: p.name,
                      className: "w-14 h-14 rounded-DEFAULT object-cover shrink-0",
                    }),
                    h(
                      "div",
                      { className: "min-w-0" },
                      h(
                        "span",
                        { className: "font-label text-[11px] text-light-secondary uppercase" },
                        `Step ${idx + 1} • ${p.category}`
                      ),
                      h("p", { className: "font-headline text-body-sm font-semibold truncate" }, p.name),
                      h("p", { className: "font-title text-label-sm font-bold" }, formatINR(p.price))
                    )
                  )
                )
              ),
              h(
                "div",
                { className: "flex flex-wrap items-center justify-between gap-2 pt-gutter-sm border-t border-light-outline-variant" },
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => setStep(0),
                    className: "font-label text-label-sm text-light-on-surface-variant underline",
                  },
                  "Retake Quiz"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      onAddRoutineToCart(routine);
                      onClose();
                    },
                    className:
                      "px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg",
                  },
                  `Add Complete Ritual • ${formatINR(routineTotal)}`
                )
              )
            )
      )
    );
  }

  function Footer({ setView, onOpenQuiz }) {
    return h(
      "footer",
      { className: "bg-light-surface border-t border-light-outline-variant py-gutter-lg px-gutter-lg mt-auto" },
      h(
        "div",
        {
          className:
            "max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md text-body-sm text-light-on-surface-variant",
        },
        h(
          "div",
          null,
          h(
            "p",
            null,
            h("strong", { className: "text-light-on-surface" }, "Botanica Luxe"),
            " — Clinical & botanical skincare formulations for daily barrier care."
          ),
          h(
            "p",
            { className: "text-[12px] mt-0.5" },
            "Interactive storefront application with local browser persistence. Demo checkout; no real payment data is collected."
          )
        ),
        h(
          "div",
          { className: "flex flex-wrap items-center gap-gutter-md font-label text-label-sm" },
          h(
            "button",
            { type: "button", onClick: () => setView("home"), className: "hover:text-light-primary" },
            "Catalog"
          ),
          h(
            "button",
            { type: "button", onClick: onOpenQuiz, className: "hover:text-light-primary" },
            "Skin Quiz"
          ),
          h(
            "button",
            { type: "button", onClick: () => setView("tracking"), className: "hover:text-light-primary" },
            "Track Order"
          ),
          h(
            "button",
            { type: "button", onClick: () => setView("admin"), className: "hover:text-light-primary" },
            "Admin Console"
          ),
          h("span", { className: "text-light-outline" }, "|"),
          h("span", null, "© 2026 Botanica Luxe")
        )
      )
    );
  }

  function MobileBottomNav({ view, setView, cartCount, onOpenQuiz, onOpenCart }) {
    const navItems = [
      { id: "home", icon: "home", label: "Home", action: () => setView("home") },
      { id: "quiz", icon: "auto_awesome", label: "Skin Quiz", action: onOpenQuiz },
      { id: "cart", icon: "shopping_bag", label: "Bag", badge: cartCount, action: onOpenCart },
      { id: "tracking", icon: "local_shipping", label: "Orders", action: () => setView("tracking") },
      { id: "account", icon: "person", label: "Account", action: () => setView("account") },
    ];

    return h(
      "nav",
      {
        "aria-label": "Mobile Navigation",
        className:
          "md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface/95 backdrop-blur-md border-t border-light-outline-variant px-2 py-1.5 flex items-center justify-around no-print",
      },
      navItems.map((item) =>
        h(
          "button",
          {
            key: item.id,
            type: "button",
            onClick: item.action,
            className: `relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-DEFAULT transition-colors ${
              view === item.id ? "text-light-primary font-semibold" : "text-light-on-surface-variant"
            }`,
          },
          h("span", { className: "material-symbols-outlined text-title-md" }, item.icon),
          item.badge > 0 &&
            h(
              "span",
              {
                className:
                  "absolute top-0.5 right-1.5 w-4 h-4 rounded-full bg-light-primary text-light-on-primary text-[9px] font-bold flex items-center justify-center",
              },
              item.badge
            ),
          h("span", { className: "font-label text-[11px]" }, item.label)
        )
      )
    );
  }

  global.BotanicaComponents = {
    ProductImage,
    Header,
    ProductCard,
    QuickViewModal,
    CartDrawer,
    SkinQuizModal,
    Footer,
    MobileBottomNav,
  };
})(window);
