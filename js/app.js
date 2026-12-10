// Botanica Luxe — Root Application & Persistence
(function (global) {
  const h = React.createElement;
  const { useState, useMemo, useEffect, useRef } = React;
  const {
    INITIAL_PRODUCTS,
    INITIAL_REVIEWS,
    INITIAL_ORDERS,
    COUPONS,
    createProductArtwork,
  } = global.BotanicaData;
  const { Header, QuickViewModal, CartDrawer, SkinQuizModal, Footer, MobileBottomNav } = global.BotanicaComponents;
  const {
    HomeView,
    ProductDetailView,
    CartView,
    CheckoutView,
    TrackingView,
    AccountView,
    AdminView,
  } = global.BotanicaViews;

  const STORAGE_PREFIX = "botanica_luxe_v1_";

  function loadStored(key, fallback) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStored(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function App() {
    const [products, setProducts] = useState(() => loadStored("products", INITIAL_PRODUCTS));
    const [orders, setOrders] = useState(() => loadStored("orders", INITIAL_ORDERS));
    const [reviews, setReviews] = useState(() => loadStored("reviews", INITIAL_REVIEWS));
    const [cart, setCart] = useState(() =>
      loadStored("cart", [
        { product: INITIAL_PRODUCTS[1], qty: 1, size: INITIAL_PRODUCTS[1].sizes[0] },
        { product: INITIAL_PRODUCTS[3], qty: 1, size: INITIAL_PRODUCTS[3].sizes[0] },
      ])
    );
    const [wishlist, setWishlist] = useState(() => loadStored("wishlist", ["p2", "p11"]));
    const [user, setUser] = useState(() =>
      loadStored("user", { name: "Priya Sharma", email: "priya.sharma@example.com", loggedIn: true })
    );
    const [skinProfile, setSkinProfile] = useState(() =>
      loadStored("skinProfile", "Combination / Sensitive")
    );
    const [checkoutForm, setCheckoutForm] = useState(() =>
      loadStored("checkoutForm", {
        fullName: "Priya Sharma",
        mobile: "9876543210",
        email: "priya.sharma@example.com",
        address: "42, Indiranagar 12th Main",
        city: "Bengaluru",
        pin: "560038",
        paymentMethod: "UPI",
      })
    );

    const [view, setView] = useState("home");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedSkinType, setSelectedSkinType] = useState("All Skin Types");
    const [sortBy, setSortBy] = useState("featured");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(INITIAL_PRODUCTS[0]);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
    const [quizOpen, setQuizOpen] = useState(false);
    const [pdpSize, setPdpSize] = useState("");
    const [pdpQty, setPdpQty] = useState(1);
    const [couponInput, setCouponInput] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [activeOrderId, setActiveOrderId] = useState(INITIAL_ORDERS[0].id);
    const [authTab, setAuthTab] = useState("login");
    const [accountTab, setAccountTab] = useState("profile");
    const [adminTab, setAdminTab] = useState("overview");
    const [newProd, setNewProd] = useState({
      name: "",
      brand: "Botanica Luxe",
      category: "Face Serums",
      price: "899",
      originalPrice: "1099",
      stock: "25",
    });
    const [editingProdId, setEditingProdId] = useState(null);
    const [toast, setToast] = useState(null);
    const toastTimer = useRef(null);

    // Persist key state changes
    useEffect(() => saveStored("products", products), [products]);
    useEffect(() => saveStored("orders", orders), [orders]);
    useEffect(() => saveStored("reviews", reviews), [reviews]);
    useEffect(() => saveStored("cart", cart), [cart]);
    useEffect(() => saveStored("wishlist", wishlist), [wishlist]);
    useEffect(() => saveStored("user", user), [user]);
    useEffect(() => saveStored("skinProfile", skinProfile), [skinProfile]);
    useEffect(() => saveStored("checkoutForm", checkoutForm), [checkoutForm]);

    const showToast = (msg) => {
      setToast(msg);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 3500);
    };

    const navigateTo = (nextView) => {
      setView(nextView);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const filteredProducts = useMemo(() => {
      const q = searchQuery.trim().toLowerCase();
      const matched = products.filter((p) => {
        const catMatch = selectedCategory === "All" || p.category === selectedCategory;
        const skinMatch =
          selectedSkinType === "All Skin Types" ||
          (p.skinType && p.skinType.toLowerCase().includes(selectedSkinType.toLowerCase()));
        const qMatch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.ingredients && p.ingredients.toLowerCase().includes(q));
        return catMatch && skinMatch && qMatch;
      });

      if (sortBy === "price-asc") return [...matched].sort((a, b) => a.price - b.price);
      if (sortBy === "price-desc") return [...matched].sort((a, b) => b.price - a.price);
      if (sortBy === "rating") return [...matched].sort((a, b) => b.rating - a.rating);
      if (sortBy === "newest") return [...matched].sort((a, b) => Number(b.isNew) - Number(a.isNew));
      return matched;
    }, [products, selectedCategory, selectedSkinType, searchQuery, sortBy]);

    const addToCart = (product, qty = 1, size = null) => {
      const chosenSize = size || product.sizes[0];
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id && i.size === chosenSize);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id && i.size === chosenSize ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [...prev, { product, qty, size: chosenSize }];
      });
      showToast(`Added ${product.name} to bag`);
    };

    const addRoutineToCart = (routineProducts) => {
      setCart((prev) => {
        let next = [...prev];
        routineProducts.forEach((product) => {
          const chosenSize = product.sizes[0];
          const idx = next.findIndex((i) => i.product.id === product.id && i.size === chosenSize);
          if (idx >= 0) {
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          } else {
            next.push({ product, qty: 1, size: chosenSize });
          }
        });
        return next;
      });
      showToast(`Added ${routineProducts.length}-step ritual to your bag`);
      setCartDrawerOpen(true);
    };

    const updateCartQty = (id, size, delta) => {
      setCart((prev) =>
        prev
          .map((i) => (i.product.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i))
          .filter((i) => i.qty > 0)
      );
    };

    const toggleWishlist = (id) => {
      setWishlist((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    };

    const cartTotals = useMemo(() => {
      const mrpTotal = cart.reduce((s, i) => s + i.product.originalPrice * i.qty, 0);
      const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
      const productDiscount = mrpTotal - subtotal;
      const couponObj = appliedCoupon ? COUPONS[appliedCoupon] : null;
      const couponDiscount = couponObj ? Math.round(subtotal * couponObj.rate) : 0;
      const delivery = subtotal >= 999 || subtotal === 0 ? 0 : 79;
      const finalTotal = Math.max(0, subtotal - couponDiscount + delivery);
      return { mrpTotal, subtotal, productDiscount, couponDiscount, delivery, finalTotal };
    }, [cart, appliedCoupon]);

    const handleApplyCoupon = () => {
      const code = couponInput.trim().toUpperCase();
      if (COUPONS[code]) {
        setAppliedCoupon(code);
        showToast(`Coupon ${code} applied (${COUPONS[code].label})!`);
      } else {
        showToast("Try GLOW15, SAGE10, or WELCOME20");
      }
    };

    const handlePlaceOrder = (e) => {
      e.preventDefault();
      if (cart.length === 0) return;
      const newId = "BL-2026-" + Math.floor(5000 + Math.random() * 4999);
      const newOrder = {
        id: newId,
        date: "09 Dec 2026",
        customer: checkoutForm.fullName,
        email: checkoutForm.email,
        address: `${checkoutForm.address}, ${checkoutForm.city} - ${checkoutForm.pin}`,
        items: cart.map((c) => ({ name: c.product.name, qty: c.qty, price: c.product.price })),
        total: cartTotals.finalTotal,
        paymentMethod: `${checkoutForm.paymentMethod} (Demo)`,
        paymentStatus: checkoutForm.paymentMethod === "Cash on Delivery" ? "Pending (COD)" : "Paid (Demo)",
        statusStep: 0,
        estimatedDelivery: "12 Dec 2026",
      };

      // Decrement product stock
      setProducts((prev) =>
        prev.map((p) => {
          const orderedQty = cart
            .filter((c) => c.product.id === p.id)
            .reduce((sum, c) => sum + c.qty, 0);
          return orderedQty > 0 ? { ...p, stock: Math.max(0, p.stock - orderedQty) } : p;
        })
      );

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setAppliedCoupon(null);
      setActiveOrderId(newId);
      navigateTo("tracking");
      showToast(`Order ${newId} placed! Tracking is now live.`);
    };

    const openPDP = (p) => {
      setSelectedProduct(p);
      setPdpSize(p.sizes[0]);
      setPdpQty(1);
      navigateTo("pdp");
    };

    const handleAddReview = (newReview) => {
      const created = {
        id: "r-" + Date.now(),
        date: "09 Dec 2026",
        skinType: skinProfile.split("•")[0].trim(),
        ...newReview,
      };
      setReviews((prev) => [created, ...prev]);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === newReview.productId ? { ...p, reviewsCount: p.reviewsCount + 1 } : p
        )
      );
      showToast("Thank you for sharing your review!");
    };

    const handleSaveProduct = (e) => {
      e.preventDefault();
      if (!newProd.name.trim()) return;
      if (editingProdId) {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingProdId
              ? {
                  ...p,
                  name: newProd.name,
                  brand: newProd.brand,
                  category: newProd.category,
                  price: Number(newProd.price),
                  originalPrice: Number(newProd.originalPrice),
                  stock: Number(newProd.stock),
                }
              : p
          )
        );
        setEditingProdId(null);
        showToast("Product updated in catalog");
      } else {
        const art = createProductArtwork(newProd.category.toUpperCase(), newProd.name.slice(0, 16).toUpperCase());
        const created = {
          id: "p-" + Date.now(),
          name: newProd.name,
          brand: newProd.brand || "Botanica Luxe",
          category: newProd.category,
          price: Number(newProd.price) || 799,
          originalPrice: Number(newProd.originalPrice) || 999,
          rating: 4.8,
          reviewsCount: 1,
          image: art,
          fallbackImage: art,
          badge: "New Arrival",
          isNew: true,
          stock: Number(newProd.stock) || 20,
          skinType: "All Skin Types",
          concerns: ["Hydration"],
          sizes: ["50 ml"],
          ingredients: "Botanical Extracts, Hyaluronic Acid, Panthenol",
          benefits: "Supports daily skin hydration and smooth, radiant texture.",
          howToUse: "Apply evenly to clean skin morning and evening.",
        };
        setProducts((prev) => [created, ...prev]);
        showToast(`Added ${created.name} to catalog`);
      }
      setNewProd({
        name: "",
        brand: "Botanica Luxe",
        category: "Face Serums",
        price: "899",
        originalPrice: "1099",
        stock: "25",
      });
    };

    const handleResetDemo = () => {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith(STORAGE_PREFIX)) localStorage.removeItem(k);
      });
      setProducts(INITIAL_PRODUCTS);
      setOrders(INITIAL_ORDERS);
      setReviews(INITIAL_REVIEWS);
      setWishlist(["p2", "p11"]);
      setCart([
        { product: INITIAL_PRODUCTS[1], qty: 1, size: INITIAL_PRODUCTS[1].sizes[0] },
        { product: INITIAL_PRODUCTS[3], qty: 1, size: INITIAL_PRODUCTS[3].sizes[0] },
      ]);
      setSkinProfile("Combination / Sensitive");
      showToast("Demo data restored to defaults");
    };

    const trackedOrder = orders.find((o) => o.id === activeOrderId) || orders[0];
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    return h(
      "div",
      { className: "min-h-screen flex flex-col bg-light-background text-light-on-background pb-16 md:pb-0" },
      // Announcement bar
      h(
        "div",
        { className: "bg-light-primary text-light-on-primary text-center py-1.5 px-gutter-md font-label text-label-sm" },
        "Complimentary Shipping on Orders Above ₹999 • Use Code ",
        h("strong", null, "GLOW15"),
        " for 15% Off"
      ),

      // Header
      h(Header, {
        view: view,
        setView: navigateTo,
        searchQuery: searchQuery,
        setSearchQuery: setSearchQuery,
        wishlistCount: wishlist.length,
        cartCount: cartCount,
        user: user,
        onOpenQuiz: () => setQuizOpen(true),
        onOpenCartDrawer: () => setCartDrawerOpen(true),
        onOpenWishlist: () => {
          navigateTo("account");
          setAccountTab("wishlist");
        },
      }),

      // Toast
      toast &&
        h(
          "div",
          {
            role: "status",
            className:
              "fixed bottom-6 right-6 z-50 rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm shadow-lg font-label text-label-sm flex items-center gap-gutter-sm animate-fade-up",
          },
          h("span", { className: "material-symbols-outlined text-title-md" }, "check_circle"),
          h("span", null, toast)
        ),

      // Main View Router
      h(
        "main",
        { className: "flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-xl" },
        view === "home" &&
          h(HomeView, {
            products: products,
            filteredProducts: filteredProducts,
            selectedCategory: selectedCategory,
            setSelectedCategory: setSelectedCategory,
            selectedSkinType: selectedSkinType,
            setSelectedSkinType: setSelectedSkinType,
            sortBy: sortBy,
            setSortBy: setSortBy,
            searchQuery: searchQuery,
            setSearchQuery: setSearchQuery,
            wishlist: wishlist,
            reviews: reviews,
            onOpenPDP: openPDP,
            onToggleWishlist: toggleWishlist,
            onAddToCart: addToCart,
            onQuickView: setQuickViewProduct,
            onOpenQuiz: () => setQuizOpen(true),
          }),

        view === "pdp" &&
          h(ProductDetailView, {
            product: selectedProduct,
            products: products,
            pdpSize: pdpSize,
            setPdpSize: setPdpSize,
            pdpQty: pdpQty,
            setPdpQty: setPdpQty,
            isWished: wishlist.includes(selectedProduct && selectedProduct.id),
            reviews: reviews,
            onAddReview: handleAddReview,
            onBack: () => navigateTo("home"),
            onOpenPDP: openPDP,
            onAddToCart: addToCart,
            onBuyNow: (prod, qty, sz) => {
              addToCart(prod, qty, sz);
              navigateTo("checkout");
            },
            onToggleWishlist: toggleWishlist,
          }),

        view === "cart" &&
          h(CartView, {
            cart: cart,
            cartTotals: cartTotals,
            couponInput: couponInput,
            setCouponInput: setCouponInput,
            appliedCoupon: appliedCoupon,
            setAppliedCoupon: setAppliedCoupon,
            handleApplyCoupon: handleApplyCoupon,
            updateCartQty: updateCartQty,
            onContinueShopping: () => navigateTo("home"),
            onProceedCheckout: () => navigateTo("checkout"),
          }),

        view === "checkout" &&
          h(CheckoutView, {
            cart: cart,
            cartTotals: cartTotals,
            checkoutForm: checkoutForm,
            setCheckoutForm: setCheckoutForm,
            onPlaceOrder: handlePlaceOrder,
          }),

        view === "tracking" &&
          h(TrackingView, {
            orders: orders,
            trackedOrder: trackedOrder,
            setActiveOrderId: setActiveOrderId,
          }),

        view === "account" &&
          h(AccountView, {
            user: user,
            setUser: setUser,
            authTab: authTab,
            setAuthTab: setAuthTab,
            accountTab: accountTab,
            setAccountTab: setAccountTab,
            skinProfile: skinProfile,
            checkoutForm: checkoutForm,
            setCheckoutForm: setCheckoutForm,
            products: products,
            wishlist: wishlist,
            orders: orders,
            onAddToCart: addToCart,
            onToggleWishlist: toggleWishlist,
            onTrackOrder: (orderId) => {
              setActiveOrderId(orderId);
              navigateTo("tracking");
            },
            onOpenQuiz: () => setQuizOpen(true),
            showToast: showToast,
          }),

        view === "admin" &&
          h(AdminView, {
            products: products,
            setProducts: setProducts,
            orders: orders,
            setOrders: setOrders,
            adminTab: adminTab,
            setAdminTab: setAdminTab,
            newProd: newProd,
            setNewProd: setNewProd,
            editingProdId: editingProdId,
            setEditingProdId: setEditingProdId,
            handleSaveProduct: handleSaveProduct,
            onResetDemo: handleResetDemo,
            showToast: showToast,
          })
      ),

      // Quick View Modal
      h(QuickViewModal, {
        product: quickViewProduct,
        onClose: () => setQuickViewProduct(null),
        onOpenPDP: openPDP,
        onAddToCart: addToCart,
      }),

      // Slide-over Bag Drawer
      h(CartDrawer, {
        isOpen: cartDrawerOpen,
        onClose: () => setCartDrawerOpen(false),
        cart: cart,
        cartTotals: cartTotals,
        updateCartQty: updateCartQty,
        onGoToCart: () => {
          setCartDrawerOpen(false);
          navigateTo("cart");
        },
        onGoToCheckout: () => {
          setCartDrawerOpen(false);
          navigateTo("checkout");
        },
      }),

      // Interactive Skin Quiz Modal
      h(SkinQuizModal, {
        isOpen: quizOpen,
        onClose: () => setQuizOpen(false),
        products: products,
        onSaveProfile: (profile) => {
          setSkinProfile(profile);
          showToast("Saved personalized skin profile");
        },
        onAddRoutineToCart: addRoutineToCart,
        onOpenPDP: openPDP,
      }),

      // Footer
      h(Footer, {
        setView: navigateTo,
        onOpenQuiz: () => setQuizOpen(true),
      }),

      // Mobile Bottom Navigation
      h(MobileBottomNav, {
        view: view,
        setView: navigateTo,
        cartCount: cartCount,
        onOpenQuiz: () => setQuizOpen(true),
        onOpenCart: () => setCartDrawerOpen(true),
      })
    );
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})(window);
