/* ==========================================================================
   KFC USA Menu & Prices (2026) — Unified JavaScript Engine
   Full USA Menu Items, Standard USD ($) Pricing, Top 22 US Cities,
   Live Search, Filters, Sorting, Details Modal & Dynamic City Pages
   ========================================================================== */

// 0. Technical SEO Dynamic Canonical & Robots Engine
(function initTechnicalSEO() {
  const CANONICAL_DOMAIN = 'https://kfc-menu-orpin.vercel.app';
  const DEDICATED_CITIES = {
    'new-york': '/city-new-york',
    'los-angeles': '/city-los-angeles',
    'chicago': '/city-chicago',
    'houston': '/city-houston',
    'miami': '/city-miami',
    'dallas': '/city-dallas',
    'phoenix': '/city-phoenix',
    'philadelphia': '/city-philadelphia',
    'san-antonio': '/city-san-antonio',
    'san-diego': '/city-san-diego',
    'atlanta': '/city-atlanta',
    'orlando': '/city-orlando',
    'las-vegas': '/city-las-vegas',
    'seattle': '/city-seattle',
    'denver': '/city-denver',
    'san-francisco': '/city-san-francisco',
    'boston': '/city-boston',
    'austin': '/city-austin',
    'columbus': '/city-columbus',
    'charlotte': '/city-charlotte',
    'indianapolis': '/city-indianapolis',
    'jacksonville': '/city-jacksonville'
  };

  try {
    const existingRobotsMeta = document.querySelector('meta[name="robots"]');
    if (existingRobotsMeta && /noindex/i.test(existingRobotsMeta.getAttribute('content') || '')) return;
    const loc = window.location;
    let path = loc.pathname;

    // 1. Normalize path (remove .html and handle index)
    if (path === '/index.html' || path === '/index') {
      path = '/';
    } else if (path.endsWith('.html')) {
      path = path.slice(0, -5);
    }

    // 2. Remove trailing slashes (e.g. /burgers/ -> /burgers)
    if (path.length > 1 && path.endsWith('/')) {
      path = path.slice(0, -1);
    }

    // 3. Handle query parameters (allow 'city' to rank, strip tracking/junk)
    const currentParams = new URLSearchParams(loc.search);
    let finalSearch = '';

    if (currentParams.has('city')) {
      const citySlug = (currentParams.get('city') || '').toLowerCase().trim();
      if (DEDICATED_CITIES[citySlug]) {
        path = DEDICATED_CITIES[citySlug];
      } else if (citySlug) {
        finalSearch = '?city=' + encodeURIComponent(citySlug);
      }
    }

    // 4. Construct the clean canonical URL
    const cleanCanonicalUrl = CANONICAL_DOMAIN + path + finalSearch;

    // 5. Update or inject <link rel="canonical">
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', cleanCanonicalUrl);

    // 6. Update or inject <meta property="og:url">
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', cleanCanonicalUrl);

    // 7. Ensure standard index robots tag is present and clean
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

  } catch (err) {
    console.error('SEO Canonical Engine error:', err);
  }
})();

// 1. Central Currency Configuration (USD Default)
const CURRENCY_CONFIG = {
  activeCurrency: 'USD',
  disclaimer: "Prices listed are standard estimated retail averages for US KFC outlets. Franchise pricing may vary by US city, state taxes, drive-thru, and delivery platforms (DoorDash, Uber Eats, Grubhub)."
};

function formatPriceHTML(price) {
  const numericPrice = typeof price === 'number' ? price : parseFloat(price);
  return `
    <div class="card-price-stack">
      <span class="price-primary">$${numericPrice.toFixed(2)}</span>
      <span class="price-secondary">USD Menu Price</span>
    </div>
  `;
}

function setGlobalCurrency(curr) {
  CURRENCY_CONFIG.activeCurrency = 'USD';
  localStorage.setItem('kfc_active_currency', 'USD');

  // Update all toggle buttons in DOM
  document.querySelectorAll('.currency-toggle-btn').forEach(btn => {
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
  });

  // Re-render open views
  if (typeof window.reRenderActiveViews === 'function') {
    window.reRenderActiveViews();
  }

  // Update modal price if modal is currently open
  const openModalItem = document.querySelector('.modal-container[data-current-item-id]');
  if (openModalItem) {
    const itemId = openModalItem.dataset.currentItemId;
    const item = KFC_MENU_DATA.find(i => i.id === itemId);
    if (item) {
      const modalPriceEl = openModalItem.querySelector('.modal-price-area');
      if (modalPriceEl) {
        modalPriceEl.innerHTML = formatPriceHTML(item.price, item.priceRange);
      }
    }
  }
}

// 2. Comprehensive 65+ Authentic USA KFC Menu Items
const KFC_MENU_DATA = [
  {
    "id": "dune-12th-spice-4pc",
    "name": "Dune x KFC 12th Spice Meal — 4 pc Tenders",
    "category": "Deals & Offers",
    "price": 12.79,
    "badge": "Dune LTO",
    "calories": "980 cal",
    "servingSize": "1 Meal",
    "description": "Current Dune x KFC limited-time meal featuring 4 tenders seasoned with 12th Spice, side, biscuit, and drink.",
    "itemsIncluded": [
      "4 pc 12th Spice Tenders",
      "1 Side",
      "Biscuit",
      "Medium Drink"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "dune-12th-spice-3pc",
    "name": "Dune x KFC 12th Spice Meal — 3 pc Tenders",
    "category": "Deals & Offers",
    "price": 10.69,
    "badge": "Dune LTO",
    "calories": "840 cal",
    "servingSize": "1 Meal",
    "description": "Current Dune x KFC limited-time meal featuring 3 tenders seasoned with 12th Spice, side, biscuit, and drink.",
    "itemsIncluded": [
      "3 pc 12th Spice Tenders",
      "1 Side",
      "Biscuit",
      "Medium Drink"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "dune-treats-arrakis",
    "name": "Treats of Arrakis",
    "category": "Desserts",
    "price": 1.99,
    "badge": "Dune LTO",
    "calories": "240 cal",
    "servingSize": "1 Treat",
    "description": "Limited-time Dune x KFC dessert treat.",
    "itemsIncluded": [
      "Treats of Arrakis"
    ],
    "image": "images/chocolate_dessert.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "dune-fremen-blue-lemonade",
    "name": "Fremen Blue Lemonade",
    "category": "Beverages",
    "price": 3.99,
    "badge": "Dune LTO",
    "calories": "210 cal",
    "servingSize": "1 Drink",
    "description": "Limited-time Dune x KFC blue lemonade. Half-gallon also available in Houston ($4.99), Chicago ($4.19), and Dallas ($4.19).",
    "itemsIncluded": [
      "Fremen Blue Lemonade"
    ],
    "image": "images/kfc_drinks.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "deal-10pc-family-feast",
    "name": "10 pc Family Feast",
    "category": "Family Deals",
    "price": 29.99,
    "badge": "National Price",
    "calories": "3,010–4,020 cal",
    "servingSize": "Family Feast",
    "description": "10 pieces of signature fried chicken with sides and biscuits — $29.99 across all 6 major cities checked.",
    "itemsIncluded": [
      "10 Pc Fried Chicken",
      "Large Sides",
      "Buttermilk Biscuits"
    ],
    "image": "images/family_bucket.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "deal-10pc-meal-deal",
    "name": "10 pc Meal Deal",
    "category": "Deals & Offers",
    "price": 19.99,
    "badge": "Best Value",
    "calories": "3,010–4,020 cal",
    "servingSize": "Family Deal",
    "description": "10-piece value meal deal — $19.99 across all 6 major cities checked.",
    "itemsIncluded": [
      "10 Pc Fried Chicken Meal Deal"
    ],
    "image": "images/bucket_pieces.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "deal-20-10pc-wings-meal",
    "name": "$20 10 pc Wings Meal",
    "category": "Deals & Offers",
    "price": 20,
    "badge": "Wings Deal",
    "calories": "1,650 cal",
    "servingSize": "10 Wings Meal",
    "description": "10 pc Wings Meal value bundle for $20.00.",
    "itemsIncluded": [
      "10 Wings Meal"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "deal-10-wings-for-10",
    "name": "10 Wings for $10",
    "category": "Deals & Offers",
    "price": 10,
    "badge": "Value Deal",
    "calories": "840 cal",
    "servingSize": "10 Wings",
    "description": "10 crispy wings for $10.00.",
    "itemsIncluded": [
      "10 Crispy Wings"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "deal-meal-for-two-sandwiches-nuggets",
    "name": "Meal for Two: 2 Sandwiches + 10 pc Nuggets",
    "category": "Deals & Offers",
    "price": 21.99,
    "badge": "Duo Meal",
    "calories": "1,710–2,890 cal",
    "servingSize": "Serves 2",
    "description": "2 chicken sandwiches + 10 pc nuggets with sides and drinks.",
    "itemsIncluded": [
      "2 Chicken Sandwiches",
      "10 Pc Nuggets",
      "Sides & Drinks"
    ],
    "image": "images/box_duo.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "deal-meal-for-two-sandwiches-tenders",
    "name": "Meal for Two: 2 Sandwiches + 4 pc Tenders",
    "category": "Deals & Offers",
    "price": 17,
    "badge": "Digital Exclusive",
    "calories": "1,680 cal",
    "servingSize": "Serves 2",
    "description": "Digital exclusive: 2 chicken sandwiches + 4 pc tenders.",
    "itemsIncluded": [
      "2 Chicken Sandwiches",
      "4 Pc Tenders"
    ],
    "image": "images/box_duo.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "deal-meal-for-two-5pc",
    "name": "Meal for Two: 5 pc Chicken",
    "category": "Deals & Offers",
    "price": 15,
    "badge": "Digital Exclusive",
    "calories": "1,540 cal",
    "servingSize": "Serves 2",
    "description": "Digital exclusive: 5 pieces of fried chicken meal for two.",
    "itemsIncluded": [
      "5 Pc Fried Chicken",
      "Sides & Biscuits"
    ],
    "image": "images/box_duo.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "go-bucket-tender",
    "name": "Tender Go Bucket",
    "category": "Fried Chicken",
    "price": 3.49,
    "badge": "Go Bucket",
    "calories": "420 cal",
    "servingSize": "1 Go Bucket",
    "description": "Portable Go Bucket with crispy chicken tenders for $3.49 across all 6 cities.",
    "itemsIncluded": [
      "Chicken Tenders",
      "Fries"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "go-bucket-nuggets",
    "name": "Nuggets Go Bucket",
    "category": "Fried Chicken",
    "price": 3.49,
    "badge": "Go Bucket",
    "calories": "390 cal",
    "servingSize": "1 Go Bucket",
    "description": "Portable Go Bucket with white-meat Kentucky Fried Nuggets for $3.49 across all 6 cities.",
    "itemsIncluded": [
      "Kentucky Fried Nuggets",
      "Fries"
    ],
    "image": "images/chicken_nuggets.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "go-bucket-wings",
    "name": "Double Crispy Hot Wings Go Bucket",
    "category": "Fried Chicken",
    "price": 3.49,
    "badge": "Go Bucket",
    "calories": "440 cal",
    "servingSize": "1 Go Bucket",
    "description": "Portable Go Bucket with Double Crispy Hot Wings for $3.49 across all 6 cities.",
    "itemsIncluded": [
      "Double Crispy Hot Wings",
      "Fries"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "sandwich-snacker",
    "name": "KFC Snacker",
    "category": "Burgers & Sandwiches",
    "price": 2.99,
    "badge": "Value",
    "calories": "310 cal",
    "servingSize": "1 Mini Sandwich",
    "description": "Mini brioche bun with 1 Hot and Crispy tender, mayo, and pickles.",
    "itemsIncluded": [
      "1 Hot & Crispy Tender",
      "Mini Brioche Bun",
      "Mayo & Pickles"
    ],
    "image": "images/cat_burgers.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "sandwich-classic",
    "name": "Classic Chicken Sandwich",
    "category": "Burgers & Sandwiches",
    "price": 5.89,
    "priceRange": "$5.39–$6.99",
    "badge": "Bestseller",
    "calories": "620–650 cal",
    "servingSize": "1 Sandwich",
    "description": "Double-breaded extra-crispy fillet with Colonel's mayo and thick pickles on a toasted brioche bun ($5.89 NY).",
    "itemsIncluded": [
      "Extra Crispy Chicken Fillet",
      "Pickles",
      "Colonel's Mayo",
      "Toasted Brioche Bun"
    ],
    "image": "images/zinger_burger.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "sandwich-spicy",
    "name": "Spicy Chicken Sandwich",
    "category": "Burgers & Sandwiches",
    "price": 5.89,
    "priceRange": "$5.39–$6.99",
    "badge": "Fan Favorite",
    "calories": "620–650 cal",
    "servingSize": "1 Sandwich",
    "description": "Fiery double-breaded fillet with spicy sauce and thick pickles on a toasted brioche bun ($5.89 NY).",
    "itemsIncluded": [
      "Spicy Extra Crispy Fillet",
      "Pickles",
      "Spicy Sauce",
      "Toasted Brioche Bun"
    ],
    "image": "images/zinger_burger.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "sandwich-classic-combo",
    "name": "Classic Chicken Sandwich Combo",
    "category": "Combos",
    "price": 8.99,
    "badge": "Combo",
    "calories": "950 cal",
    "servingSize": "1 Combo",
    "description": "Classic Chicken Sandwich + Secret Recipe Fries + medium fountain drink ($8.99 NY).",
    "itemsIncluded": [
      "Classic Chicken Sandwich",
      "Secret Recipe Fries",
      "Medium Drink"
    ],
    "image": "images/cat_combos.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "sandwich-spicy-combo",
    "name": "Spicy Chicken Sandwich Combo",
    "category": "Combos",
    "price": 8.99,
    "badge": "Combo",
    "calories": "950 cal",
    "servingSize": "1 Combo",
    "description": "Spicy Chicken Sandwich + Secret Recipe Fries + medium fountain drink ($8.99 NY; $11.29 in LA).",
    "itemsIncluded": [
      "Spicy Chicken Sandwich",
      "Secret Recipe Fries",
      "Medium Drink"
    ],
    "image": "images/cat_combos.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "combo-snacker",
    "name": "KFC Snacker Combo",
    "category": "Combos",
    "price": 7.99,
    "badge": "Combo",
    "calories": "680 cal",
    "servingSize": "1 Combo",
    "description": "KFC Snacker + 1 side + medium fountain drink ($7.99 NY).",
    "itemsIncluded": [
      "KFC Snacker",
      "1 Side",
      "Medium Drink"
    ],
    "image": "images/cat_combos.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "box-feast-7",
    "name": "$7 Box Feast",
    "category": "Signature Boxes",
    "price": 7,
    "badge": "Value Feast",
    "calories": "860–1,350 cal",
    "servingSize": "1 Box",
    "description": "1 KFC Snacker + 5 pc nuggets + Secret Recipe Fries + medium drink + 1 dipping sauce.",
    "itemsIncluded": [
      "1 KFC Snacker",
      "5 Pc Nuggets",
      "Secret Recipe Fries",
      "Medium Drink + 1 Sauce"
    ],
    "image": "images/signature_box.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "box-feast-9",
    "name": "$9 Box Feast",
    "category": "Signature Boxes",
    "price": 9,
    "badge": "Value Feast",
    "calories": "1,120 cal",
    "servingSize": "1 Box",
    "description": "2 KFC Snackers + 5 pc nuggets + fries + medium drink + 1 dipping sauce.",
    "itemsIncluded": [
      "2 KFC Snackers",
      "5 Pc Nuggets",
      "Fries",
      "Medium Drink + 1 Sauce"
    ],
    "image": "images/signature_box.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "box-feast-11",
    "name": "$11 Box Feast",
    "category": "Signature Boxes",
    "price": 11,
    "badge": "Box Feast",
    "calories": "1,340 cal",
    "servingSize": "1 Box",
    "description": "1 chicken sandwich (Classic or Spicy) + 2 tenders + fries + medium drink + 2 dipping sauces.",
    "itemsIncluded": [
      "1 Chicken Sandwich",
      "2 Tenders",
      "Fries",
      "Medium Drink + 2 Sauces"
    ],
    "image": "images/signature_box.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "box-classic-nuggets-big",
    "name": "Classic Sandwich + Nuggets Big Box Meal",
    "category": "Signature Boxes",
    "price": 11.39,
    "badge": "Big Box",
    "calories": "1,290 cal",
    "servingSize": "1 Big Box",
    "description": "Classic Chicken Sandwich + nuggets + sides + medium drink ($11.39 NY).",
    "itemsIncluded": [
      "Classic Chicken Sandwich",
      "Nuggets",
      "Sides",
      "Medium Drink"
    ],
    "image": "images/cat_boxes.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "box-spicy-nuggets-big",
    "name": "Spicy Sandwich + Nuggets Big Box Meal",
    "category": "Signature Boxes",
    "price": 11.39,
    "badge": "Big Box",
    "calories": "1,290 cal",
    "servingSize": "1 Big Box",
    "description": "Spicy Chicken Sandwich + nuggets + sides + medium drink ($11.39 NY).",
    "itemsIncluded": [
      "Spicy Chicken Sandwich",
      "Nuggets",
      "Sides",
      "Medium Drink"
    ],
    "image": "images/cat_boxes.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "box-3pc-chicken-big",
    "name": "3 pc Chicken Big Box Meal",
    "category": "Signature Boxes",
    "price": 13.89,
    "badge": "Big Box",
    "calories": "1,350 cal",
    "servingSize": "1 Big Box",
    "description": "3 pieces of fried chicken + 2 sides + biscuit + medium drink ($13.89 NY).",
    "itemsIncluded": [
      "3 Pc Fried Chicken",
      "2 Sides",
      "Biscuit",
      "Medium Drink"
    ],
    "image": "images/signature_box.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "box-5pc-tenders-big",
    "name": "5 pc Tenders Big Box Meal",
    "category": "Signature Boxes",
    "price": 13.99,
    "badge": "Big Box",
    "calories": "1,380 cal",
    "servingSize": "1 Big Box",
    "description": "5 hand-breaded tenders + 2 sides + biscuit + dipping sauces + medium drink ($13.99 NY).",
    "itemsIncluded": [
      "5 Pc Tenders",
      "2 Sides",
      "Biscuit",
      "Medium Drink"
    ],
    "image": "images/signature_box.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "box-wings-wedges-fan-favorites",
    "name": "Wings and Wedges Fan Favorites Box",
    "category": "Signature Boxes",
    "price": 20,
    "badge": "New 2026",
    "calories": "2,400 cal",
    "servingSize": "Group Box",
    "description": "Double Crispy Hot Wings and returning Potato Wedges in a shareable Fan Favorites Box.",
    "itemsIncluded": [
      "Double Crispy Hot Wings",
      "Potato Wedges",
      "Dipping Sauces"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "chicken-breast",
    "name": "Chicken Breast (A La Carte)",
    "category": "Fried Chicken",
    "price": 5.19,
    "badge": "A La Carte",
    "calories": "390 cal",
    "servingSize": "1 Piece",
    "description": "Single Original Recipe or Extra Crispy chicken breast ($5.19 NY).",
    "itemsIncluded": [
      "1 Chicken Breast"
    ],
    "image": "images/fried_chicken.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "chicken-drum",
    "name": "Chicken Drum (A La Carte)",
    "category": "Fried Chicken",
    "price": 4.49,
    "badge": "A La Carte",
    "calories": "130 cal",
    "servingSize": "1 Piece",
    "description": "Single Original Recipe or Extra Crispy drumstick ($4.49 NY).",
    "itemsIncluded": [
      "1 Chicken Drumstick"
    ],
    "image": "images/fried_chicken.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "chicken-thigh",
    "name": "Chicken Thigh (A La Carte)",
    "category": "Fried Chicken",
    "price": 4.49,
    "badge": "A La Carte",
    "calories": "290 cal",
    "servingSize": "1 Piece",
    "description": "Single Original Recipe or Extra Crispy chicken thigh ($4.49 NY).",
    "itemsIncluded": [
      "1 Chicken Thigh"
    ],
    "image": "images/fried_chicken.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "chicken-wing",
    "name": "Chicken Wing (A La Carte)",
    "category": "Fried Chicken",
    "price": 2.79,
    "badge": "A La Carte",
    "calories": "130 cal",
    "servingSize": "1 Piece",
    "description": "Single Original Recipe or Extra Crispy chicken wing ($2.79 NY).",
    "itemsIncluded": [
      "1 Chicken Wing"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "wings-6pc",
    "name": "Double Crispy Hot Wings — 6 pc",
    "category": "Fried Chicken",
    "price": 7.49,
    "badge": "New 2026",
    "calories": "510 cal",
    "servingSize": "6 Wings",
    "description": "6 Double Crispy Hot Wings ($7.49 NY).",
    "itemsIncluded": [
      "6 Double Crispy Hot Wings"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "wings-12pc",
    "name": "Double Crispy Hot Wings — 12 pc",
    "category": "Fried Chicken",
    "price": 14.49,
    "badge": "Wings Pack",
    "calories": "1,020 cal",
    "servingSize": "12 Wings",
    "description": "12 Double Crispy Hot Wings ($14.49 NY).",
    "itemsIncluded": [
      "12 Double Crispy Hot Wings"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "wings-20pc",
    "name": "Double Crispy Hot Wings — 20 pc",
    "category": "Fried Chicken",
    "price": 23.99,
    "badge": "Party Pack",
    "calories": "1,700 cal",
    "servingSize": "20 Wings",
    "description": "20 Double Crispy Hot Wings ($23.99 NY).",
    "itemsIncluded": [
      "20 Double Crispy Hot Wings"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "wings-wedges-combo",
    "name": "Wings & Wedges Combo",
    "category": "Combos",
    "price": 9.99,
    "badge": "New 2026",
    "calories": "880 cal",
    "servingSize": "1 Combo",
    "description": "Double Crispy Hot Wings paired with returning Potato Wedges and drink ($9.99 NY).",
    "itemsIncluded": [
      "Double Crispy Hot Wings",
      "Potato Wedges",
      "Drink"
    ],
    "image": "images/hot_wings.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "chicken-combo-2pc",
    "name": "Chicken Combo (2, 3, 4 pc)",
    "category": "Combos",
    "price": 9.19,
    "priceRange": "from $9.19",
    "badge": "Combo",
    "calories": "780–1,350 cal",
    "servingSize": "1 Combo",
    "description": "Bone-in fried chicken combo with 1 side, warm biscuit, and medium drink (from $9.19 NY).",
    "itemsIncluded": [
      "2–4 Pc Fried Chicken",
      "1 Side",
      "Biscuit",
      "Drink"
    ],
    "image": "images/cat_chicken.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "tender-single",
    "name": "Chicken Tender (Single)",
    "category": "Fried Chicken",
    "price": 2.79,
    "badge": "A La Carte",
    "calories": "170 cal",
    "servingSize": "1 Tender",
    "description": "Single hand-breaded 100% white-meat chicken tender ($2.79 NY).",
    "itemsIncluded": [
      "1 Chicken Tender"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "tenders-combos",
    "name": "Tenders Combos (3, 4, 5 pc)",
    "category": "Combos",
    "price": 9.99,
    "priceRange": "from $9.99",
    "badge": "Combo",
    "calories": "840–1,120 cal",
    "servingSize": "1 Combo",
    "description": "3, 4, or 5 tenders with fries, biscuit, dipping sauce, and drink (from $9.99 NY).",
    "itemsIncluded": [
      "3–5 Tenders",
      "Fries",
      "Biscuit",
      "Sauce & Drink"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "nuggets-combo",
    "name": "Nuggets Combo (8, 12 pc)",
    "category": "Combos",
    "price": 8.99,
    "priceRange": "from $8.99",
    "badge": "Combo",
    "calories": "650–850 cal",
    "servingSize": "1 Combo",
    "description": "8 or 12 piece Kentucky Fried Nuggets combo with side, biscuit, and drink (from $8.99 NY).",
    "itemsIncluded": [
      "8 or 12 Pc Nuggets",
      "Side",
      "Biscuit",
      "Drink"
    ],
    "image": "images/chicken_nuggets.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "nuggets-only",
    "name": "Nuggets Only (5, 8, 10, 12, 24, 36, 50 pc)",
    "category": "Fried Chicken",
    "price": 5.19,
    "priceRange": "from $5.19",
    "badge": "Nuggets",
    "calories": "180–2,500 cal",
    "servingSize": "5–50 Pieces",
    "description": "100% white-meat Kentucky Fried Nuggets a la carte (from $5.19 NY).",
    "itemsIncluded": [
      "Kentucky Fried Nuggets"
    ],
    "image": "images/chicken_nuggets.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "family-chicken-nuggets-2499",
    "name": "Chicken & Nuggets Family Meal",
    "category": "Family Deals",
    "price": 24.99,
    "badge": "Digital Exclusive",
    "calories": "2,900 cal",
    "servingSize": "Family Meal",
    "description": "Digital exclusive Chicken & Nuggets Family Meal ($24.99 NY).",
    "itemsIncluded": [
      "Bone-In Chicken",
      "Nuggets",
      "Family Sides & Biscuits"
    ],
    "image": "images/family_bucket.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "build-a-bucket-chicken",
    "name": "Build-A-Bucket: 8 pc Chicken",
    "category": "Family Deals",
    "price": 20,
    "priceRange": "$20.00 ($25.00 LA)",
    "badge": "Value Bucket",
    "calories": "2,640–3,240 cal",
    "servingSize": "Feeds 4",
    "description": "8 dark-meat pieces (drums & thighs) + 4 individual sides + 4 biscuits. $20.00 in NY/Houston/Chicago/Miami/Dallas; $25.00 in Los Angeles.",
    "itemsIncluded": [
      "8 Dark-Meat Pieces",
      "4 Individual Sides",
      "4 Biscuits"
    ],
    "image": "images/family_bucket.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "build-a-bucket-tenders",
    "name": "Build-A-Bucket: 8 pc Tenders",
    "category": "Family Deals",
    "price": 20,
    "priceRange": "$20.00 ($25.00 LA)",
    "badge": "Value Bucket",
    "calories": "2,580 cal",
    "servingSize": "Feeds 4",
    "description": "8 Original Recipe tenders + 4 individual sides + 4 biscuits + 4 dipping sauces ($20.00; $25.00 in Los Angeles).",
    "itemsIncluded": [
      "8 Tenders",
      "4 Individual Sides",
      "4 Biscuits",
      "4 Sauces"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": true,
    "isDeal": true
  },
  {
    "id": "family-chicken-tenders-feast",
    "name": "Chicken & Tenders Feast (6 pc + 6 pc)",
    "category": "Family Deals",
    "price": 30,
    "badge": "Feast",
    "calories": "3,300 cal",
    "servingSize": "Family Feast",
    "description": "6 pieces of fried chicken + 6 tenders with large sides and biscuits ($30.00 NY).",
    "itemsIncluded": [
      "6 Pc Chicken",
      "6 Pc Tenders",
      "Large Sides & Biscuits"
    ],
    "image": "images/family_festival.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-6pc-12nuggets",
    "name": "6 pc Chicken + 12 pc Nuggets Family Meal",
    "category": "Family Deals",
    "price": 27.99,
    "badge": "Digital Exclusive",
    "calories": "3,100 cal",
    "servingSize": "Family Meal",
    "description": "Digital exclusive: 6 pc fried chicken + 12 pc nuggets with sides and biscuits ($27.99 NY).",
    "itemsIncluded": [
      "6 Pc Chicken",
      "12 Pc Nuggets",
      "Sides & Biscuits"
    ],
    "image": "images/family_bucket.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-8pc-meal",
    "name": "8 pc Chicken Meal",
    "category": "Family Deals",
    "price": 30.19,
    "priceRange": "$26.69–$33.19",
    "badge": "Most Popular",
    "calories": "2,300–4,800 cal",
    "servingSize": "Feeds 3–4",
    "description": "8 pieces of chicken with 2 large sides and 4 biscuits ($30.19 NY, $26.69 Houston, $33.19 LA, $31.29 Chicago, $28.79 Miami, $28.69 Dallas).",
    "itemsIncluded": [
      "8 Pc Fried Chicken",
      "2 Large Sides",
      "4 Biscuits"
    ],
    "image": "images/family_bucket.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-12pc-meal",
    "name": "12 pc Chicken Meal",
    "category": "Family Deals",
    "price": 40.79,
    "priceRange": "$36.69–$47.19",
    "badge": "Family Feast",
    "calories": "4,200 cal",
    "servingSize": "Feeds 5–6",
    "description": "12 pieces of chicken with 3 large sides and 6 biscuits ($40.79 NY, $36.69 Houston, $47.19 LA, $40.29 Chicago, $36.99 Dallas).",
    "itemsIncluded": [
      "12 Pc Fried Chicken",
      "3 Large Sides",
      "6 Biscuits"
    ],
    "image": "images/family_festival.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-16pc-meal",
    "name": "16 pc Chicken Meal",
    "category": "Family Deals",
    "price": 48.79,
    "priceRange": "$46.69–$57.39",
    "badge": "Mega Feast",
    "calories": "5,600 cal",
    "servingSize": "Feeds 7–8",
    "description": "16 pieces of chicken with 4 large sides and 8 biscuits ($48.79 NY, $46.69 Houston, $57.39 LA, $49.29 Chicago, $47.99 Dallas).",
    "itemsIncluded": [
      "16 Pc Fried Chicken",
      "4 Large Sides",
      "8 Biscuits"
    ],
    "image": "images/cat_family.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-tenders-meals",
    "name": "Tenders Meals (8, 12, 16 pc)",
    "category": "Family Deals",
    "price": 29.99,
    "priceRange": "from $29.99",
    "badge": "Family Tenders",
    "calories": "2,650–4,800 cal",
    "servingSize": "8–16 Tenders",
    "description": "Family-size tenders meals with large sides, biscuits, and dipping sauces (from $29.99 NY).",
    "itemsIncluded": [
      "8–16 Tenders",
      "Large Sides",
      "Biscuits & Sauces"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-chicken-only",
    "name": "Chicken Only Bucket (8, 12, 16 pc)",
    "category": "Family Deals",
    "price": 21.99,
    "priceRange": "from $21.99",
    "badge": "Bucket Only",
    "calories": "2,100–4,200 cal",
    "servingSize": "8–16 Pieces",
    "description": "Chicken-only bucket with no sides or biscuits (from $21.99 NY).",
    "itemsIncluded": [
      "8, 12, or 16 Pc Fried Chicken"
    ],
    "image": "images/bucket_pieces.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "family-tenders-only",
    "name": "Tenders Only Bucket (8, 12, 16 pc)",
    "category": "Family Deals",
    "price": 21.99,
    "priceRange": "from $21.99",
    "badge": "Tenders Only",
    "calories": "1,360–2,720 cal",
    "servingSize": "8–16 Tenders",
    "description": "Tenders-only bucket with dipping sauces (from $21.99 NY).",
    "itemsIncluded": [
      "8, 12, or 16 Tenders"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": true,
    "isDeal": false
  },
  {
    "id": "bowl-famous",
    "name": "Famous Bowl (Mashed Potato Bowl)",
    "category": "Combos",
    "price": 6.79,
    "priceRange": "$6.19–$6.79",
    "badge": "Bestseller",
    "calories": "590 cal",
    "servingSize": "1 Bowl",
    "description": "Mashed potatoes, sweet corn, crispy nuggets, brown gravy, and 3-cheese blend ($6.79 NY/Houston/Miami, $6.39 Chicago, $6.19 Dallas; not listed in LA).",
    "itemsIncluded": [
      "Mashed Potatoes & Gravy",
      "Sweet Corn",
      "Crispy Nuggets",
      "3-Cheese Blend"
    ],
    "image": "images/kfc_famous_bowl.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "bowl-famous-combo",
    "name": "Famous Bowl Combo",
    "category": "Combos",
    "price": 7.69,
    "badge": "Combo",
    "calories": "800 cal",
    "servingSize": "1 Combo",
    "description": "Famous Bowl paired with a fountain drink ($7.69 NY).",
    "itemsIncluded": [
      "Famous Bowl",
      "Medium Drink"
    ],
    "image": "images/kfc_famous_bowl.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "bowl-mac-cheese",
    "name": "Mac & Cheese Bowl",
    "category": "Combos",
    "price": 6.79,
    "badge": "Comfort Bowl",
    "calories": "540 cal",
    "servingSize": "1 Bowl",
    "description": "Homestyle cheddar mac & cheese topped with crispy nuggets and shredded cheese ($6.79 NY).",
    "itemsIncluded": [
      "Mac & Cheese",
      "Crispy Nuggets",
      "3-Cheese Blend"
    ],
    "image": "images/kfc_mac_cheese.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "bowl-mac-cheese-combo",
    "name": "Mac & Cheese Bowl Combo",
    "category": "Combos",
    "price": 5,
    "badge": "Value Combo",
    "calories": "750 cal",
    "servingSize": "1 Combo",
    "description": "Mac & Cheese Bowl combo ($5.00 NY).",
    "itemsIncluded": [
      "Mac & Cheese Bowl",
      "Drink"
    ],
    "image": "images/kfc_mac_cheese.jpg",
    "isPopular": true,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": true
  },
  {
    "id": "pot-pie",
    "name": "Pot Pie",
    "category": "Combos",
    "price": 7.19,
    "badge": "Baked Fresh",
    "calories": "720 cal",
    "servingSize": "1 Pot Pie",
    "description": "Shredded chicken, diced potatoes, peas, and carrots in savory gravy under a flaky golden crust ($7.19 NY).",
    "itemsIncluded": [
      "Chunky Chicken Pot Pie"
    ],
    "image": "images/kfc_pot_pie.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "pot-pie-combo",
    "name": "Pot Pie Combo",
    "category": "Combos",
    "price": 7.29,
    "badge": "Combo",
    "calories": "930 cal",
    "servingSize": "1 Combo",
    "description": "Chunky Chicken Pot Pie + medium fountain drink ($7.29 NY).",
    "itemsIncluded": [
      "Chicken Pot Pie",
      "Medium Drink"
    ],
    "image": "images/kfc_pot_pie.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-biscuit",
    "name": "Warm Buttermilk Biscuit",
    "category": "Snacks & Sides",
    "price": 1.59,
    "badge": "Classic",
    "calories": "180 cal",
    "servingSize": "1 Biscuit",
    "description": "Warm, flaky buttermilk biscuit ($1.59 NY).",
    "itemsIncluded": [
      "1 Buttermilk Biscuit"
    ],
    "image": "images/buttermilk_biscuits.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-potato-wedges",
    "name": "Potato Wedges",
    "category": "Snacks & Sides",
    "price": 3.89,
    "badge": "Back in 2026",
    "calories": "310 cal",
    "servingSize": "Individual",
    "description": "Seasoned crispy KFC Potato Wedges are back ($3.89 NY).",
    "itemsIncluded": [
      "Potato Wedges"
    ],
    "image": "images/crispy_fries.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-secret-fries",
    "name": "Secret Recipe Fries",
    "category": "Snacks & Sides",
    "price": 3.89,
    "badge": "Side",
    "calories": "320 cal",
    "servingSize": "Individual",
    "description": "Crispy skin-on fries seasoned with Colonel herbs and spices ($3.89 NY).",
    "itemsIncluded": [
      "Secret Recipe Fries"
    ],
    "image": "images/crispy_fries.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-mashed-potatoes",
    "name": "Mashed Potatoes and Gravy",
    "category": "Snacks & Sides",
    "price": 3.89,
    "badge": "Classic Side",
    "calories": "130 cal",
    "servingSize": "Individual",
    "description": "Creamy mashed potatoes topped with signature brown gravy ($3.89 NY).",
    "itemsIncluded": [
      "Mashed Potatoes & Gravy"
    ],
    "image": "images/kfc_mashed_potatoes.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-mac-cheese",
    "name": "Mac & Cheese",
    "category": "Snacks & Sides",
    "price": 3.89,
    "badge": "Side",
    "calories": "280 cal",
    "servingSize": "Individual",
    "description": "Rich, creamy cheddar mac & cheese ($3.89 NY).",
    "itemsIncluded": [
      "Mac & Cheese"
    ],
    "image": "images/kfc_mac_cheese.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-coleslaw",
    "name": "Cole Slaw",
    "category": "Snacks & Sides",
    "price": 3.89,
    "badge": "Side",
    "calories": "170 cal",
    "servingSize": "Individual",
    "description": "Freshly chopped cabbage and carrots in sweet tangy dressing ($3.89 NY).",
    "itemsIncluded": [
      "Cole Slaw"
    ],
    "image": "images/kfc_coleslaw.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-sweet-corn",
    "name": "Sweet Corn",
    "category": "Snacks & Sides",
    "price": 3.89,
    "badge": "Side",
    "calories": "100 cal",
    "servingSize": "Individual",
    "description": "Buttered sweet whole kernel corn ($3.89 NY).",
    "itemsIncluded": [
      "Sweet Corn"
    ],
    "image": "images/cat_snacks.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "side-brown-gravy",
    "name": "Signature Brown Gravy",
    "category": "Snacks & Sides",
    "price": 2.79,
    "badge": "Gravy",
    "calories": "120 cal",
    "servingSize": "Side",
    "description": "Rich roasted chicken brown gravy ($2.79 NY).",
    "itemsIncluded": [
      "Signature Brown Gravy"
    ],
    "image": "images/kfc_mashed_potatoes.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "sauce-dipping",
    "name": "Dipping Sauces (10 Varieties)",
    "category": "Snacks & Sides",
    "price": 0.39,
    "badge": "10 Sauces",
    "calories": "40–140 cal",
    "servingSize": "1 Cup",
    "description": "Comeback Sauce, Sticky Chicky Sweet 'n Sour Sauce, KFC Sauce, Classic Ranch, Buffalo Ranch, Honey BBQ, Honey Mustard, Honey Sauce, Hot Sauce, and Ketchup ($0.39 each).",
    "itemsIncluded": [
      "Comeback Sauce",
      "Sticky Chicky Sweet 'n Sour",
      "KFC Sauce",
      "Ranch / Honey BBQ / More"
    ],
    "image": "images/cat_snacks.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "dessert-cookie",
    "name": "Chocolate Chunk Cookie",
    "category": "Desserts",
    "price": 0.99,
    "badge": "Sweet",
    "calories": "150 cal",
    "servingSize": "1 Cookie",
    "description": "Warm baked chocolate chunk cookie ($0.99 NY).",
    "itemsIncluded": [
      "1 Chocolate Chunk Cookie"
    ],
    "image": "images/chocolate_dessert.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "dessert-choc-chip-cake",
    "name": "Chocolate Chip Cake",
    "category": "Desserts",
    "price": 5.19,
    "badge": "New Dessert",
    "calories": "540 cal",
    "servingSize": "1 Cake",
    "description": "Rich Chocolate Chip Cake dessert listed on kfc.com ($5.19 NY).",
    "itemsIncluded": [
      "Chocolate Chip Cake"
    ],
    "image": "images/chocolate_dessert.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "drink-lemonade",
    "name": "KFC Signature Lemonade",
    "category": "Beverages",
    "price": 3.99,
    "badge": "Refreshing",
    "calories": "200 cal",
    "servingSize": "Medium/Large",
    "description": "Classic tart & sweet KFC Signature Lemonade ($3.99 NY).",
    "itemsIncluded": [
      "KFC Signature Lemonade"
    ],
    "image": "images/kfc_drinks.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "drink-sweet-lightning",
    "name": "Mountain Dew Sweet Lightning",
    "category": "Beverages",
    "price": 3.99,
    "badge": "KFC Exclusive",
    "calories": "220 cal",
    "servingSize": "Fountain",
    "description": "Exclusive peach-and-honey Mountain Dew flavor crafted for KFC ($3.99 NY).",
    "itemsIncluded": [
      "Mountain Dew Sweet Lightning"
    ],
    "image": "images/kfc_drinks.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "drink-pepsi",
    "name": "Pepsi / Pepsi Zero Sugar / Starry / Sweet Tea",
    "category": "Beverages",
    "price": 3.99,
    "badge": "Fountain",
    "calories": "0–250 cal",
    "servingSize": "Fountain",
    "description": "Pepsi, Pepsi Zero Sugar, Mountain Dew, Starry, and Sweet Tea ($3.99 NY).",
    "itemsIncluded": [
      "Fountain Beverage"
    ],
    "image": "images/kfc_drinks.jpg",
    "isPopular": false,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "drink-dirty-sodas",
    "name": "Dirty Sodas (Pepsi, Lemonade, Sweet Lightning, Starry, Mtn Dew)",
    "category": "Beverages",
    "price": 4.89,
    "priceRange": "$3.29–$4.89",
    "badge": "New 2026",
    "calories": "280–340 cal",
    "servingSize": "1 Dirty Soda",
    "description": "Pepsi, Lemonade, Mountain Dew Sweet Lightning (limited time), Pepsi Zero, Starry, and Mountain Dew Dirty Soda ($4.89 NY; $3.29 Dallas, incl. Dr Pepper Dirty Soda in Dallas).",
    "itemsIncluded": [
      "Dirty Soda Creamer & Flavor Swirl"
    ],
    "image": "images/kfc_krushers_drinks.jpg",
    "isPopular": true,
    "isBestValue": false,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "kids-5pc-nuggets",
    "name": "5 pc Nugget Kids Meal",
    "category": "Family Deals",
    "price": 5.19,
    "badge": "Kids Meal",
    "calories": "420 cal",
    "servingSize": "Kids Meal",
    "description": "5 white-meat nuggets with kids side and kids drink ($5.19 NY).",
    "itemsIncluded": [
      "5 Pc Nuggets",
      "Kids Side",
      "Kids Drink"
    ],
    "image": "images/chicken_nuggets.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  },
  {
    "id": "kids-2pc-tenders",
    "name": "2 pc Tenders Kids Meal",
    "category": "Family Deals",
    "price": 5.19,
    "badge": "Kids Meal",
    "calories": "460 cal",
    "servingSize": "Kids Meal",
    "description": "2 crispy chicken tenders with kids side and kids drink ($5.19 NY).",
    "itemsIncluded": [
      "2 Pc Tenders",
      "Kids Side",
      "Kids Drink"
    ],
    "image": "images/chicken_tenders.jpg",
    "isPopular": false,
    "isBestValue": true,
    "isFamilyMeal": false,
    "isDeal": false
  }
];

// 3. Top 22 US Metropolitan City Directories with Highlights & FAQs
const KFC_CITIES_DATA = [
  {
    slug: "new-york",
    name: "New York City, NY",
    state: "New York",
    outlets: "65+ Outlets",
    highlights: "Times Square Manhattan, Harlem, Brooklyn Flatbush, Queens Flushing, Bronx Grand Concourse, Staten Island Mall",
    deliveryHours: "10:30 AM – 02:00 AM (Late Night Select)",
    popularCombo: "KFC Spicy Chicken Sandwich Combo & 8 Pc Bucket",
    description: "From midtown Manhattan skyscrapers to Brooklyn and Queens neighborhoods, KFC New York serves millions of commuters and locals with fast drive-thrus, walk-up counters, and 24/7 delivery options via DoorDash and Uber Eats.",
    faqs: [
      { q: "What is the average KFC Chicken Sandwich price in New York City?", a: "In NYC metro branches, the standalone KFC Chicken Sandwich is typically priced around $5.99 to $6.49, while the full combo with Secret Recipe Fries and a medium drink averages $9.49 to $9.99." },
      { q: "Is late night KFC delivery available in Manhattan and Brooklyn?", a: "Yes, numerous KFC locations in Manhattan (such as 125th St Harlem and 14th St) and Brooklyn offer late-night delivery until 2:00 AM through the official KFC App and third-party delivery partners." },
      { q: "How much does an 8 Piece Family Meal cost in New York?", a: "The 8-piece Family Meal with 2 large homestyle sides and 4 warm biscuits is standard at approximately $24.99 across New York locations." }
    ]
  },
  {
    slug: "los-angeles",
    name: "Los Angeles, CA",
    state: "California",
    outlets: "55+ Outlets",
    highlights: "Hollywood Blvd, Downtown LA (DTLA), Koreatown, Santa Monica, Long Beach, Pasadena, Glendale",
    deliveryHours: "10:00 AM – 01:00 AM",
    popularCombo: "10 Pc Saucy Nuggets & 12 Pc Family Feast",
    description: "Across Los Angeles County, KFC restaurants offer quick drive-thru lanes and mobile order pick-up. Popular with families and late-night diners craving extra crispy chicken and saucy nuggets.",
    faqs: [
      { q: "Are KFC prices in Los Angeles subject to local California taxes?", a: "Yes, listed menu prices in Los Angeles are before local state and county sales taxes. Most meal combos range from $8.99 to $11.49." },
      { q: "Where are the busiest KFC drive-thrus in LA?", a: "High-volume drive-thru branches include Western Ave in Koreatown, Sunset Blvd in Hollywood, and Long Beach Blvd." },
      { q: "How much is the KFC Famous Bowl in Los Angeles?", a: "The KFC Famous Bowl is typically priced around $6.99 in the Greater Los Angeles area." }
    ]
  },
  {
    slug: "chicago",
    name: "Chicago, IL",
    state: "Illinois",
    outlets: "40+ Outlets",
    highlights: "The Loop, Lincoln Park, Logan Square, South Side, Cicero, Evanston, Schaumburg",
    deliveryHours: "10:30 AM – 12:30 AM",
    popularCombo: "3 Pc Hand-Breaded Tenders & Famous Bowl",
    description: "Chicagoans count on KFC for hot, crispy comfort food during cold winters and summer block parties. Easily accessible in the Loop and across suburban Cook County.",
    faqs: [
      { q: "Can I order KFC catering buckets in Chicago?", a: "Yes, Chicago branches offer 16-piece and 20-piece tenders catering boxes ideal for tailgates and family gatherings." },
      { q: "What is the 3 Pc Tenders Combo price in Chicago?", a: "The 3 Pc Tenders Combo with fries, biscuit, and beverage costs approximately $8.99." }
    ]
  },
  {
    slug: "houston",
    name: "Houston, TX",
    state: "Texas",
    outlets: "48+ Outlets",
    highlights: "Midtown, Galleria, Katy Freeway, Westheimer Rd, Sugar Land, Spring, Pearland",
    deliveryHours: "10:30 AM – 01:00 AM",
    popularCombo: "8 Pc Chicken Meal & MTN DEW Sweet Lightning",
    description: "Houston features expansive KFC branches with dual drive-thru lanes, serving classic southern fried chicken, sweet iced tea, and buttermilk biscuits across Harris County.",
    faqs: [
      { q: "Does KFC Houston carry MTN DEW Sweet Lightning on tap?", a: "Yes, all official KFC fountain dispensers in Houston carry the exclusive Sweet Lightning peach-honey flavor." },
      { q: "What is the price of the $20 Taste of KFC deal in Houston?", a: "The $20 Taste of KFC Meal Deal (6 pcs chicken, 4 individual sides, 4 biscuits) is available for $20.00 at participating Houston locations." }
    ]
  },
  {
    slug: "miami",
    name: "Miami, FL",
    state: "Florida",
    outlets: "32+ Outlets",
    highlights: "South Beach, Little Havana (Calle Ocho), Brickell, Coral Gables, Hialeah, Doral, Miami Gardens",
    deliveryHours: "10:30 AM – 02:00 AM",
    popularCombo: "KFC Spicy Chicken Sandwich & 12 Pc Nuggets",
    description: "Miami's vibrant food scene embraces KFC for beachside lunches, late-night dinners, and family buckets. Bilingual staff and drive-thrus operate across Miami-Dade.",
    faqs: [
      { q: "Is there a bilingual Spanish KFC menu in Miami?", a: "Yes, KFC locations across Miami and Hialeah provide bilingual service and Spanish menu assistance (Menú y Precios de KFC en Estados Unidos / KFC Precios USA)." },
      { q: "How much are 12 Pc Nuggets in Miami?", a: "12 pieces of 100% white-meat hand-breaded nuggets cost approximately $7.99." }
    ]
  },
  {
    slug: "dallas",
    name: "Dallas, TX",
    state: "Texas",
    outlets: "38+ Outlets",
    highlights: "Downtown Dallas, Uptown, Plano, Arlington, Irving, Fort Worth, Frisco",
    deliveryHours: "10:30 AM – 12:00 AM",
    popularCombo: "12 Pc Family Feast & Extra Crispy Tenders",
    description: "Serving the bustling Dallas-Fort Worth metroplex with high-capacity drive-thrus and mobile app order ahead pick-up points.",
    faqs: [
      { q: "What is the cost of a 12 Pc Family Feast in Dallas?", a: "The 12 Pc Family Feast (12 pcs chicken, 3 large sides, 6 biscuits) is priced at $33.99." }
    ]
  },
  {
    slug: "phoenix",
    name: "Phoenix, AZ",
    state: "Arizona",
    outlets: "30+ Outlets",
    highlights: "Camelback Rd, Scottsdale, Tempe (ASU Campus), Mesa, Glendale, Chandler",
    deliveryHours: "10:00 AM – 11:30 PM",
    popularCombo: "4 Pc Tenders Big Box & Secret Recipe Fries",
    description: "Phoenix and Valley of the Sun residents enjoy fast drive-thru service and air-conditioned dining rooms across Maricopa County.",
    faqs: [
      { q: "Where is the closest KFC near ASU Tempe campus?", a: "A popular student KFC location operates on Rural Rd near Apache Blvd in Tempe." }
    ]
  },
  {
    slug: "philadelphia",
    name: "Philadelphia, PA",
    state: "Pennsylvania",
    outlets: "28+ Outlets",
    highlights: "Center City, South Philly (Broad St), North Philly, University City, Northeast Philly",
    deliveryHours: "10:30 AM – 01:00 AM",
    popularCombo: "Famous Bowl & Classic Chicken Sandwich Combo",
    description: "Philadelphia outlets serve students, sports fans, and local neighborhoods with quick counter service and delivery.",
    faqs: [
      { q: "Can I get KFC delivery near South Philly sports stadiums?", a: "Yes, delivery is active across South Philadelphia via the KFC app, DoorDash, and Uber Eats." }
    ]
  },
  {
    slug: "san-antonio",
    name: "San Antonio, TX",
    state: "Texas",
    outlets: "26+ Outlets",
    highlights: "River Walk area, Alamo Heights, San Pedro Ave, Westover Hills, Medical Center",
    deliveryHours: "10:30 AM – 11:30 PM",
    popularCombo: "8 Pc Bucket & Buttermilk Biscuits",
    description: "San Antonio families trust KFC for authentic Original Recipe chicken and southern sides across Bexar County.",
    faqs: [
      { q: "How much are buttermilk biscuits at San Antonio KFCs?", a: "An individual biscuit is $1.29, while a 4-pack of warm biscuits costs $4.49." }
    ]
  },
  {
    slug: "san-diego",
    name: "San Diego, CA",
    state: "California",
    outlets: "24+ Outlets",
    highlights: "Mission Valley, Pacific Beach, Chula Vista, El Cajon, Clairemont, Escondido",
    deliveryHours: "10:30 AM – 11:00 PM",
    popularCombo: "3 Pc Chicken Combo & Southern Sweet Tea",
    description: "San Diego's sunny coast features modern KFC locations equipped with drive-thrus and mobile pick-up cubbies.",
    faqs: [
      { q: "What is the price of the 3 Pc Combo in San Diego?", a: "The 3 Pc Chicken Combo is around $10.99 with side, biscuit, and beverage." }
    ]
  },
  {
    slug: "atlanta",
    name: "Atlanta, GA",
    state: "Georgia",
    outlets: "35+ Outlets",
    highlights: "Midtown, Downtown Atlanta, Buckhead, Decatur, Marietta, College Park, Alpharetta",
    deliveryHours: "10:30 AM – 01:00 AM",
    popularCombo: "Chunky Pot Pie & Extra Crispy Tenders Combo",
    description: "In the heart of the South, Atlanta KFC locations serve hot, golden fried chicken, sweet tea, and warm biscuits to millions of residents and travelers passing through Hartsfield-Jackson.",
    faqs: [
      { q: "Is there a KFC near Atlanta Hartsfield Airport?", a: "Yes, several outlets operate along Virginia Ave and Camp Creek Pkwy within minutes of the airport." }
    ]
  },
  {
    slug: "orlando",
    name: "Orlando, FL",
    state: "Florida",
    outlets: "25+ Outlets",
    highlights: "International Drive, Kissimmee, Universal Blvd, Downtown Orlando, Winter Park",
    deliveryHours: "10:30 AM – 01:30 AM",
    popularCombo: "16 Pc Mega Feast & Apple Pie Poppers",
    description: "A favorite for tourists and theme park visitors looking for high-value family meals on International Drive and US-192.",
    faqs: [
      { q: "Can I order family buckets near Disney and Universal in Orlando?", a: "Yes, high-volume branches along I-Drive and Kissimmee specialize in family buckets and fast mobile orders." }
    ]
  },
  {
    slug: "las-vegas",
    name: "Las Vegas, NV",
    state: "Nevada",
    outlets: "22+ Outlets",
    highlights: "Las Vegas Strip vicinity, Henderson, North Las Vegas, Spring Valley, Summerlin",
    deliveryHours: "10:00 AM – 03:00 AM (Late Night)",
    popularCombo: "Spicy Chicken Sandwich Combo & Saucy Nuggets",
    description: "Late-night dining capital featuring extended hours, 24/7 delivery options, and convenient drive-thrus off the Las Vegas Strip.",
    faqs: [
      { q: "How late is KFC open in Las Vegas?", a: "Multiple Las Vegas branches operate drive-thru lanes until 2:00 AM or 3:00 AM on weekends." }
    ]
  },
  {
    slug: "seattle",
    name: "Seattle, WA",
    state: "Washington",
    outlets: "18+ Outlets",
    highlights: "Downtown Seattle, Rainier Ave, Ballard, Bellevue, Renton, Tacoma",
    deliveryHours: "10:30 AM – 11:00 PM",
    popularCombo: "KFC Classic Chicken Sandwich & Famous Bowl",
    description: "Pacific Northwest locations serving hot, hearty comfort meals and crispy chicken tenders.",
    faqs: [
      { q: "How much does a Classic Chicken Sandwich cost in Seattle?", a: "In the Seattle metropolitan area, the sandwich is priced at $5.99." }
    ]
  },
  {
    slug: "denver",
    name: "Denver, CO",
    state: "Colorado",
    outlets: "20+ Outlets",
    highlights: "Colfax Ave, Downtown Denver, Aurora, Lakewood, Thornton, Highlands Ranch",
    deliveryHours: "10:30 AM – 11:00 PM",
    popularCombo: "Chunky Chicken Pot Pie & 8 Pc Meal",
    description: "Mile High City residents enjoy hearty warm pot pies, mashed potatoes, and crispy chicken buckets after a day in the mountains.",
    faqs: [
      { q: "What is the price of the Chunky Pot Pie in Denver?", a: "The Chicken Pot Pie is priced at $6.99." }
    ]
  },
  {
    slug: "san-francisco",
    name: "San Francisco, CA",
    state: "California",
    outlets: "16+ Outlets",
    highlights: "Mission District, Geary Blvd, South San Francisco, Oakland, Daly City, Berkeley",
    deliveryHours: "10:30 AM – 11:00 PM",
    popularCombo: "5 Pc Tenders Combo & Secret Recipe Fries",
    description: "Serving the Bay Area with digital pick-up kiosks and swift delivery options across SF, Oakland, and Peninsula cities.",
    faqs: [
      { q: "Are mobile orders available at SF Bay Area KFC locations?", a: "Yes, express mobile order pick-up is enabled at all Bay Area locations." }
    ]
  },
  {
    slug: "boston",
    name: "Boston, MA",
    state: "Massachusetts",
    outlets: "15+ Outlets",
    highlights: "Dorchester, Roxbury, East Boston, Cambridge, Quincy, Medford",
    deliveryHours: "10:30 AM – 11:30 PM",
    popularCombo: "Classic Chicken Sandwich Combo & Mac & Cheese",
    description: "Serving Greater Boston colleges and neighborhoods with hot chicken combos, crispy fries, and rich Mac & Cheese.",
    faqs: [
      { q: "What is the price of Mac & Cheese in Boston KFCs?", a: "Individual Mac & Cheese is priced at $3.49." }
    ]
  },
  {
    slug: "austin",
    name: "Austin, TX",
    state: "Texas",
    outlets: "18+ Outlets",
    highlights: "South Congress, North Lamar, Riverside Dr, Round Rock, Cedar Park",
    deliveryHours: "10:30 AM – 12:00 AM",
    popularCombo: "Spicy Famous Bowl & 8 Pc Chicken Bucket",
    description: "Capital of Texas favorite for quick lunches, student meals near UT Austin, and weekend family buckets.",
    faqs: [
      { q: "How much is an 8 Pc Bucket (chicken only) in Austin?", a: "The 8 Pc chicken-only bucket is $18.99." }
    ]
  },
  {
    slug: "columbus",
    name: "Columbus, OH",
    state: "Ohio",
    outlets: "22+ Outlets",
    highlights: "High St (Ohio State campus), Dublin, Westerville, Reynoldsburg, Grove City",
    deliveryHours: "10:30 AM – 11:30 PM",
    popularCombo: "4 Pc Tenders Box & Apple Pie Poppers",
    description: "Serving Central Ohio and Buckeye fans with hot tenders, big boxes, and delicious dessert poppers.",
    faqs: [
      { q: "How much are Apple Pie Poppers in Columbus?", a: "A 4-pack of warm Apple Pie Poppers is $2.99." }
    ]
  },
  {
    slug: "charlotte",
    name: "Charlotte, NC",
    state: "North Carolina",
    outlets: "24+ Outlets",
    highlights: "South Blvd, University City, Independence Blvd, Concord, Gastonia, Huntersville",
    deliveryHours: "10:30 AM – 11:00 PM",
    popularCombo: "8 Pc Family Meal & Buttermilk Biscuits",
    description: "Queen City favorite for authentic southern comfort chicken, crispy tenders, and sweet tea.",
    faqs: [
      { q: "What sides come with the 8 Pc Family Meal in Charlotte?", a: "You get 2 large sides (such as Mashed Potatoes & Coleslaw) and 4 biscuits." }
    ]
  },
  {
    slug: "indianapolis",
    name: "Indianapolis, IN",
    state: "Indiana",
    outlets: "20+ Outlets",
    highlights: "Speedway, Broad Ripple, Greenwood, Carmel, Castleton, Fishers",
    deliveryHours: "10:30 AM – 11:00 PM",
    popularCombo: "KFC Chicken Sandwich & 3 Pc Tenders Combo",
    description: "Hoosier state favorite offering fast drive-thrus near the Indianapolis Motor Speedway and suburban hubs.",
    faqs: [
      { q: "What is the price of the KFC Chicken Sandwich in Indianapolis?", a: "The standalone sandwich is $5.99." }
    ]
  },
  {
    slug: "jacksonville",
    name: "Jacksonville, FL",
    state: "Florida",
    outlets: "22+ Outlets",
    highlights: "Beach Blvd, Southside, Arlington, Orange Park, Mandarin, Northside",
    deliveryHours: "10:30 AM – 11:30 PM",
    popularCombo: "12 Pc Family Feast & MTN DEW Sweet Lightning",
    description: "Extensive network across Duval County with convenient drive-thrus and family-friendly dining.",
    faqs: [
      { q: "Can I order 12 Pc Family Meals in Jacksonville?", a: "Yes, the 12 Pc Family Feast is available for $33.99." }
    ]
  }
];

// 4. Render Menu Card HTML (USD + Badges + Serving/Calories)
function createCardHTML(item) {
  const isGoldBadge = item.badge === 'Bestseller' || item.badge === 'Top Seller' || item.badge === 'Value Saver' || item.badge === 'Big Box';
  const priceHTML = formatPriceHTML(item.price, item.priceRange);

  return `
    <article class="food-card" data-id="${item.id}" data-category="${item.category}" data-price="${item.price}">
      <div class="card-img-wrapper">
        ${item.badge ? `<span class="card-badge ${isGoldBadge ? 'gold' : ''}">${item.badge}</span>` : ''}
        <img src="${item.image}" srcset="${item.image} 600w" sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 360px" alt="${item.name} - KFC USA Menu" loading="lazy" decoding="async" width="600" height="448">
        <span class="card-calorie-pill">${item.calories}</span>
      </div>
      <div class="card-body">
        <div class="card-meta-top">
          <span class="card-category">${item.category}</span>
          <span class="card-serving-tag">🍽️ ${item.servingSize}</span>
        </div>
        <h3 class="card-title">${item.name}</h3>
        <p class="card-desc">${item.description}</p>
        
        <div class="card-includes-preview">
          <strong>Includes:</strong> ${item.itemsIncluded.slice(0, 3).join(' • ')}${item.itemsIncluded.length > 3 ? '...' : ''}
        </div>

        <div class="card-footer">
          <div class="card-price-container">
            ${priceHTML}
          </div>
          <button class="btn-card-details" onclick="openItemModal('${item.id}')" aria-label="View details for ${item.name}">
            View Details
          </button>
        </div>
      </div>
    </article>
  `;
}

// 5. Grid Renderer
function renderMenuGrid(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!items || items.length === 0) {
    container.innerHTML = `
      <div class="no-results-box">
        <div class="no-results-icon">🍗</div>
        <h3>No matching menu items found</h3>
        <p>Try clearing your search keyword, adjusting the price filter, or switching categories.</p>
        <button class="btn btn-secondary" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(createCardHTML).join('');
}

// 6. Curated Spotlight Sections Renderer (Popular, Best Value, Family Deals, Latest Offers, Bowls, Tenders, Sides)
function renderSpotlightSections() {
  const popularContainer = document.getElementById('spotlight-popular-container');
  const bestValueContainer = document.getElementById('spotlight-value-container');
  const familyContainer = document.getElementById('spotlight-family-container');
  const dealsContainer = document.getElementById('spotlight-deals-container');
  const bowlsContainer = document.getElementById('spotlight-bowls-container');
  const tendersContainer = document.getElementById('spotlight-tenders-container');
  const sidesContainer = document.getElementById('spotlight-sides-container');

  if (popularContainer) {
    const popularIds = [
      'sandwich-classic',
      'sandwich-spicy',
      'chicken-combo-2pc',
      'bowl-famous'
    ];
    const popularItems = popularIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    popularContainer.innerHTML = popularItems.map(createCardHTML).join('');
  }
  if (bestValueContainer) {
    const valueIds = [
      'sandwich-snacker',
      'go-bucket-nuggets',
      'box-feast-7',
      'box-feast-9'
    ];
    const valueItems = valueIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    bestValueContainer.innerHTML = valueItems.map(createCardHTML).join('');
  }
  if (familyContainer) {
    const familyIds = [
      'build-a-bucket-chicken',
      'deal-10pc-family-feast',
      'family-8pc-meal',
      'family-12pc-meal'
    ];
    const familyItems = familyIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    familyContainer.innerHTML = familyItems.map(createCardHTML).join('');
  }
  if (dealsContainer) {
    const dealIds = [
      'dune-12th-spice-4pc',
      'deal-10pc-meal-deal',
      'box-feast-7',
      'deal-10-wings-for-10'
    ];
    const dealsItems = dealIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    dealsContainer.innerHTML = dealsItems.map(createCardHTML).join('');
  }
  if (bowlsContainer) {
    const bowlIds = [
      'bowl-famous',
      'pot-pie',
      'bowl-mac-cheese',
      'box-5pc-tenders-big'
    ];
    const bowlItems = bowlIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    bowlsContainer.innerHTML = bowlItems.map(createCardHTML).join('');
  }
  if (tendersContainer) {
    const tenderIds = [
      'go-bucket-tender',
      'go-bucket-wings',
      'wings-6pc',
      'wings-wedges-combo'
    ];
    const tenderItems = tenderIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    tendersContainer.innerHTML = tenderItems.map(createCardHTML).join('');
  }
  if (sidesContainer) {
    const sideIds = [
      'side-potato-wedges',
      'side-secret-fries',
      'side-mashed-potatoes',
      'dessert-choc-chip-cake',
      'drink-sweet-lightning',
      'drink-dirty-sodas'
    ];
    const sideItems = sideIds.map(id => KFC_MENU_DATA.find(i => i.id === id)).filter(Boolean);
    sidesContainer.innerHTML = sideItems.map(createCardHTML).join('');
  }
}

// 7. Price Comparison Table Renderer (USD)
function renderPriceTable(tableId, items) {
  const tableContainer = document.getElementById(tableId);
  if (!tableContainer) return;

  if (!items || items.length === 0) {
    tableContainer.innerHTML = `<p class="no-table-data">No items available for current selection.</p>`;
    return;
  }

  let tableHTML = `
    <div class="table-responsive">
      <table class="price-table">
        <thead>
          <tr>
            <th>Menu Item</th>
            <th>Category</th>
            <th>Serving Size</th>
            <th>Est. Calories</th>
            <th>Price (USD $)</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
  `;

  items.forEach(item => {
    tableHTML += `
      <tr>
        <td class="table-item-name">
          <strong>${item.name}</strong>
          ${item.badge ? `<span class="table-badge">${item.badge}</span>` : ''}
        </td>
        <td><span class="table-category-badge">${item.category}</span></td>
        <td class="table-muted">${item.servingSize}</td>
        <td class="table-muted">${item.calories}</td>
        <td class="table-price-pk" style="color:#d62300; font-weight:700;">${item.priceRange || ('$' + item.price.toFixed(2))}</td>
        <td class="table-price-usd">${item.isDeal ? 'Deal' : (item.isFamilyMeal ? 'Family Meal' : 'A La Carte / Combo')}</td>
        <td>
          <button class="btn-table-action" onclick="openItemModal('${item.id}')">Details</button>
        </td>
      </tr>
    `;
  });

  tableHTML += `
        </tbody>
      </table>
    </div>
  `;

  tableContainer.innerHTML = tableHTML;
}

// 8. Rich Detail Modal Handler
function openItemModal(itemId) {
  const item = KFC_MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  const modalOverlay = document.getElementById('item-modal');
  const modalContainer = document.getElementById('modal-content-area');
  if (!modalOverlay || !modalContainer) return;

  modalContainer.dataset.currentItemId = item.id;
  const priceHTML = formatPriceHTML(item.price, item.priceRange);

  modalContainer.innerHTML = `
    <button class="modal-close-btn" onclick="closeItemModal()" aria-label="Close dialog">&times;</button>
    
    <div class="modal-split-layout">
      <div class="modal-img-wrapper">
        <img src="${item.image}" srcset="${item.image} 600w" sizes="(max-width: 768px) 100vw, 600px" alt="${item.name} - KFC USA Menu" loading="lazy" decoding="async" width="600" height="448" style="width:100%; height:100%; object-fit:cover;">
        ${item.badge ? `<span class="modal-badge-tag">${item.badge}</span>` : ''}
      </div>
      
      <div class="modal-content">
        <div class="modal-meta-bar">
          <span class="modal-category">${item.category}</span>
          <span class="modal-serving">🍽️ ${item.servingSize}</span>
          <span class="modal-cal">🔥 ${item.calories}</span>
        </div>

        <h2 class="modal-title">${item.name}</h2>
        
        <div class="modal-price-area">
          ${priceHTML}
        </div>

        <p class="modal-desc">${item.description}</p>
        
        <div class="modal-details-grid">
          <div class="modal-box">
            <h4>📦 Meal Includes / Ingredients:</h4>
            <ul class="modal-items-list">
              ${item.itemsIncluded.map(inc => `<li>✓ ${inc}</li>`).join('')}
            </ul>
          </div>
          
          <div class="modal-box">
            <h4>🥗 Nutritional & Allergen Info:</h4>
            <div class="modal-nutri-tags">
              <span class="nutri-pill">Calories: <strong>${item.calories}</strong></span>
              <span class="nutri-pill">Serving: <strong>${item.servingSize}</strong></span>
              <span class="nutri-pill">100% Real Chicken</span>
              <span class="nutri-pill">Contains wheat, milk, soy</span>
            </div>
          </div>
        </div>

        <div class="modal-disclaimer-card">
          <span class="icon">🛡️</span>
          <div>
            <strong>Consumer Notice:</strong> ${CURRENCY_CONFIG.disclaimer} This is an independent consumer price guide not affiliated with KFC or Yum! Brands. Prices and item availability may vary by US location.
          </div>
        </div>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeItemModal() {
  const modalOverlay = document.getElementById('item-modal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// 9. Interactive Filtering, Search & Sorting Engine
function initMenuPage(initialCategory = 'All') {
  let activeCategory = initialCategory;
  let searchQuery = '';
  let activePriceRange = 'all';
  let activeSortOption = 'popular';

  const searchInput = document.getElementById('menu-search-input');
  const searchClear = document.getElementById('search-clear-btn');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const priceFilterSelect = document.getElementById('price-filter-select');
  const sortSelect = document.getElementById('menu-sort-select');

  // Parse URL search parameters (supports Google Sitelinks SearchBox ?q=...)
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const paramQuery = urlParams.get('q') || urlParams.get('search') || '';
    if (paramQuery) {
      searchQuery = paramQuery.trim();
      if (searchInput) searchInput.value = searchQuery;
      if (searchClear) searchClear.style.display = 'block';
    }
  } catch (err) {
    console.error('Error parsing search params:', err);
  }

  function getFilteredItems() {
    return KFC_MENU_DATA.filter(item => {
      // Category match
      const targetCat = activeCategory.toLowerCase();
      const itemCat = item.category.toLowerCase();
      const matchCat = (
        activeCategory === 'All' ||
        itemCat === targetCat ||
        itemCat.includes(targetCat) ||
        targetCat.includes(itemCat) ||
        (targetCat.includes('sandwich') && (itemCat.includes('sandwich') || itemCat.includes('burger'))) ||
        (targetCat.includes('burger') && (itemCat.includes('sandwich') || itemCat.includes('burger'))) ||
        (targetCat.includes('chicken') && (itemCat.includes('chicken') || itemCat.includes('tender') || itemCat.includes('nugget'))) ||
        (targetCat.includes('combo') && (itemCat.includes('combo') || itemCat.includes('bowl') || itemCat.includes('pie'))) ||
        (targetCat.includes('box') && (itemCat.includes('box') || itemCat.includes('fill up'))) ||
        (targetCat.includes('family') && (itemCat.includes('family') || itemCat.includes('bucket') || item.isFamilyMeal)) ||
        (targetCat.includes('bucket') && (itemCat.includes('family') || itemCat.includes('bucket') || item.isFamilyMeal)) ||
        (targetCat.includes('snack') && (itemCat.includes('snack') || itemCat.includes('side'))) ||
        (targetCat.includes('side') && (itemCat.includes('snack') || itemCat.includes('side'))) ||
        (targetCat.includes('beverage') && (itemCat.includes('beverage') || itemCat.includes('drink') || itemCat.includes('dessert'))) ||
        (targetCat.includes('drink') && (itemCat.includes('beverage') || itemCat.includes('drink') || itemCat.includes('dessert'))) ||
        (targetCat.includes('deal') && (itemCat.includes('deal') || item.isDeal))
      );

      // Keyword match
      const q = searchQuery.toLowerCase();
      const matchQuery = !q || (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.itemsIncluded.some(inc => inc.toLowerCase().includes(q))
      );

      // Price filter match (USD)
      let matchPrice = true;
      if (activePriceRange === 'under-5') {
        matchPrice = item.price < 5.00;
      } else if (activePriceRange === '5-10') {
        matchPrice = item.price >= 5.00 && item.price <= 10.00;
      } else if (activePriceRange === '10-20') {
        matchPrice = item.price > 10.00 && item.price <= 20.00;
      } else if (activePriceRange === 'over-20') {
        matchPrice = item.price > 20.00;
      }

      return matchCat && matchQuery && matchPrice;
    }).sort((a, b) => {
      if (activeSortOption === 'price-low') {
        return a.price - b.price;
      } else if (activeSortOption === 'price-high') {
        return b.price - a.price;
      } else if (activeSortOption === 'name-az') {
        return a.name.localeCompare(b.name);
      }
      // Default: popularity / bestsellers first
      const scoreA = (a.isPopular ? 10 : 0) + (a.badge ? 5 : 0);
      const scoreB = (b.isPopular ? 10 : 0) + (b.badge ? 5 : 0);
      return scoreB - scoreA;
    });
  }

  function updateView() {
    const filtered = getFilteredItems();
    renderMenuGrid('menu-grid-container', filtered);
    renderPriceTable('price-table-container', filtered);

    // Update result count if indicator exists
    const resultCountEl = document.getElementById('search-result-count');
    if (resultCountEl) {
      resultCountEl.textContent = `Showing ${filtered.length} item${filtered.length === 1 ? '' : 's'}`;
    }
  }

  // Register global refresh callback
  window.reRenderActiveViews = () => {
    updateView();
    renderSpotlightSections();
  };

  // Search input listeners
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      if (searchClear) {
        searchClear.style.display = searchQuery ? 'block' : 'none';
      }
      updateView();
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      searchClear.style.display = 'none';
      updateView();
    });
  }

  // Category filter tabs
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category || 'All';
      updateView();
    });
  });

  // Price range dropdown
  if (priceFilterSelect) {
    priceFilterSelect.addEventListener('change', (e) => {
      activePriceRange = e.target.value;
      updateView();
    });
  }

  // Sort dropdown
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSortOption = e.target.value;
      updateView();
    });
  }

  window.resetFilters = () => {
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.style.display = 'none';
    searchQuery = '';
    activeCategory = 'All';
    activePriceRange = 'all';
    activeSortOption = 'popular';
    filterBtns.forEach(b => {
      if (b.dataset.category === 'All') b.classList.add('active');
      else b.classList.remove('active');
    });
    if (priceFilterSelect) priceFilterSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'popular';
    updateView();
  };

  // Initial render
  updateView();
  renderSpotlightSections();
}

// 10. Dynamic City Page Controller (for city.html?city=[slug] or direct execution)
function initCityPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const citySlug = urlParams.get('city') || window.location.hash.replace('#', '') || 'new-york';

  const city = KFC_CITIES_DATA.find(c => c.slug.toLowerCase() === citySlug.toLowerCase()) || KFC_CITIES_DATA[0];

  // Update Page Title and Meta Tags
  document.title = `KFC Menu with Prices in ${city.name} (2026) – USA Price Directory`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.content = `Check KFC ${city.name} menu items, prices in USD ($), Chicken Sandwich prices, fried chicken bucket deals, outlet locations, and local FAQs across ${city.name}.`;
  }

  // Sync Canonical & OpenGraph tags for current city
  const dedicatedCityRoutes = {
    'new-york': '/city-new-york',
    'los-angeles': '/city-los-angeles',
    'chicago': '/city-chicago',
    'houston': '/city-houston',
    'miami': '/city-miami',
    'dallas': '/city-dallas',
    'phoenix': '/city-phoenix',
    'philadelphia': '/city-philadelphia',
    'san-antonio': '/city-san-antonio',
    'san-diego': '/city-san-diego',
    'atlanta': '/city-atlanta',
    'orlando': '/city-orlando',
    'las-vegas': '/city-las-vegas',
    'seattle': '/city-seattle',
    'denver': '/city-denver',
    'san-francisco': '/city-san-francisco',
    'boston': '/city-boston',
    'austin': '/city-austin',
    'columbus': '/city-columbus',
    'charlotte': '/city-charlotte',
    'indianapolis': '/city-indianapolis',
    'jacksonville': '/city-jacksonville'
  };
  const cityPath = dedicatedCityRoutes[city.slug.toLowerCase()] 
    ? dedicatedCityRoutes[city.slug.toLowerCase()] 
    : `/city?city=${encodeURIComponent(city.slug.toLowerCase())}`;
  const cityCanonicalUrl = `https://kfc-menu-orpin.vercel.app${cityPath}`;

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', cityCanonicalUrl);
  }

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) {
    ogUrl.setAttribute('content', cityCanonicalUrl);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', `KFC Menu & Prices in ${city.name} – KFC USA Menu Guide`);
  }

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', `KFC ${city.name} menu prices, deals, and branch directory in USD ($).`);
  }

  // Update City Hero Content
  const cityNameEls = document.querySelectorAll('.city-dynamic-name');
  cityNameEls.forEach(el => el.textContent = city.name);

  const cityH1 = document.getElementById('city-page-h1');
  if (cityH1) cityH1.textContent = `KFC Menu & Prices in ${city.name}`;

  const cityDesc = document.getElementById('city-page-desc');
  if (cityDesc) cityDesc.textContent = city.description;

  const cityOutlets = document.getElementById('city-outlets-stat');
  if (cityOutlets) cityOutlets.textContent = city.outlets;

  const cityHours = document.getElementById('city-hours-stat');
  if (cityHours) cityHours.textContent = city.deliveryHours;

  const cityCombo = document.getElementById('city-combo-stat');
  if (cityCombo) cityCombo.textContent = city.popularCombo;

  const cityLocations = document.getElementById('city-locations-list');
  if (cityLocations) {
    const areas = city.highlights.split(',').map(s => s.trim());
    cityLocations.innerHTML = areas.map(area => `
      <div class="city-location-badge">
        <span class="loc-pin">📍</span>
        <span>${area}</span>
      </div>
    `).join('');
  }

  // Setup Interactive Multi-Category Menu Controls & Search for City Page
  setupCityMenuControls(city);

  // Render City FAQs
  const cityFaqList = document.getElementById('city-faq-list');
  if (cityFaqList && city.faqs) {
    cityFaqList.innerHTML = city.faqs.map(faq => `
      <div class="accordion-item">
        <button class="accordion-header">
          ${faq.q}
          <span class="accordion-icon">▼</span>
        </button>
        <div class="accordion-body">
          <p>${faq.a}</p>
        </div>
      </div>
    `).join('');
    initAccordions();
  }

  // Inject City JSON-LD Schema (FAQPage + Restaurant / WebPage)
  if (city.faqs && city.faqs.length > 0) {
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": city.faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    });
    document.head.appendChild(schemaScript);
  }
}

// 10b. City Menu Controller (Filters + Search + Real-Time Rendering)
function setupCityMenuControls(city) {
  const cityItemsGrid = document.getElementById('city-items-grid');
  if (!cityItemsGrid) return;

  const filterBtns = document.querySelectorAll('#city-category-filters .filter-btn');
  const searchInput = document.getElementById('city-item-search');
  let activeCategory = 'All';
  let searchQuery = '';

  function getCityFilteredItems() {
    return KFC_MENU_DATA.filter(item => {
      // Category match
      let matchCat = true;
      if (activeCategory !== 'All') {
        if (activeCategory === 'Burgers & Sandwiches' || activeCategory === 'Sandwiches') {
          matchCat = item.category === 'Burgers & Sandwiches';
        } else if (activeCategory === 'Fried Chicken') {
          matchCat = item.category === 'Fried Chicken' || item.category === 'Chicken Tenders' || item.category === 'Nuggets';
        } else if (activeCategory === 'Combos') {
          matchCat = item.category === 'Combos';
        } else if (activeCategory === 'Signature Boxes') {
          matchCat = item.category === 'Signature Boxes';
        } else if (activeCategory === 'Family Deals' || activeCategory === 'Family Buckets') {
          matchCat = item.category === 'Family Deals' || item.isFamilyMeal;
        } else if (activeCategory === 'Snacks & Sides') {
          matchCat = item.category === 'Snacks & Sides';
        } else if (activeCategory === 'Beverages') {
          matchCat = item.category === 'Beverages';
        } else if (activeCategory === 'Desserts') {
          matchCat = item.category === 'Desserts';
        } else if (activeCategory === 'Deals & Offers') {
          matchCat = item.category === 'Deals & Offers' || item.isDeal;
        } else {
          matchCat = item.category.toLowerCase().includes(activeCategory.toLowerCase());
        }
      }

      // Search query match
      let matchSearch = true;
      if (searchQuery) {
        matchSearch = item.name.toLowerCase().includes(searchQuery) ||
                      item.description.toLowerCase().includes(searchQuery) ||
                      item.category.toLowerCase().includes(searchQuery) ||
                      (item.itemsIncluded && item.itemsIncluded.some(inc => inc.toLowerCase().includes(searchQuery)));
      }

      return matchCat && matchSearch;
    });
  }

  function renderCityGrid() {
    const items = getCityFilteredItems();
    if (items.length === 0) {
      cityItemsGrid.innerHTML = `
        <div class="no-results-box" style="grid-column: 1/-1;">
          <div class="no-results-icon">🍗</div>
          <h3>No matching items found</h3>
          <p>Try switching categories or searching for a different dish.</p>
        </div>
      `;
      return;
    }
    cityItemsGrid.innerHTML = items.map(createCardHTML).join('');
  }

  // Bind category button click events
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category || 'All';
      renderCityGrid();
    });
  });

  // Bind search input events
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderCityGrid();
    });
  }

  // Initial render
  renderCityGrid();

  // Attach rerender
  const currentReRender = window.reRenderActiveViews;
  window.reRenderActiveViews = function() {
    if (typeof currentReRender === 'function') currentReRender();
    renderCityGrid();
  };
}

// 10c. Controller for Dedicated City Pages
function initDedicatedCityMenu(citySlug) {
  const city = KFC_CITIES_DATA.find(c => c.slug.toLowerCase() === citySlug.toLowerCase()) || KFC_CITIES_DATA[0];
  setupCityMenuControls(city);
  initAccordions();
}

// 11. Global FAQ Accordion Toggle
function initAccordions() {
  const headers = document.querySelectorAll('.accordion-header');
  headers.forEach(header => {
    if (header.dataset.hasAccordionEvent) return;
    header.dataset.hasAccordionEvent = "true";

    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// 12. Navigation Drawer Controls
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');

  if (mobileToggle && drawer && overlay) {
    mobileToggle.addEventListener('click', () => {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      mobileToggle.setAttribute('aria-expanded', 'true');
    });

    const closeNav = () => {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    if (drawerClose) drawerClose.addEventListener('click', closeNav);
    overlay.addEventListener('click', closeNav);

    // Close drawer when any nav link is clicked
    drawer.querySelectorAll('.mobile-nav-links a').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    // Close on Escape key for accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeNav();
      }
    });
  }
}

// 13. Back to Top Button Handler
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 14. Currency Switcher Handler
function initCurrencySwitcher() {
  document.querySelectorAll('.currency-toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      setGlobalCurrency('USD');
    });
  });
  setGlobalCurrency(CURRENCY_CONFIG.activeCurrency);
}

// Global Modal Overlay Close Listener
document.addEventListener('click', (e) => {
  const modalOverlay = document.getElementById('item-modal');
  if (e.target === modalOverlay) {
    closeItemModal();
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeItemModal();
  }
});


// 15. Local Static Server / file:// Clean-URL Fallback
function initLocalCleanUrlFallback() {
  const isFileProtocol = window.location.protocol === 'file:';
  const isLocalHost = ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname);
  if (!isFileProtocol && !isLocalHost) return;

  let useHtmlExt = isFileProtocol || window.location.pathname.endsWith('.html');

  if (isLocalHost && !useHtmlExt) {
    fetch('/menu', { method: 'HEAD' })
      .then(res => { if (!res.ok) useHtmlExt = true; })
      .catch(() => { useHtmlExt = true; });
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const rawHref = link.getAttribute('href');
    if (!rawHref || !rawHref.startsWith('/')) return;

    const [pathPart, hashPart] = rawHref.split('#');
    const [cleanPath, queryPart] = pathPart.split('?');
    if (/\.[a-z0-9]+$/i.test(cleanPath)) return;

    if (useHtmlExt) {
      e.preventDefault();
      let target = cleanPath === '/' ? 'index.html' : (cleanPath.replace(/^\//, '') + '.html');
      if (!isFileProtocol) target = '/' + target;
      if (queryPart) target += '?' + queryPart;
      if (hashPart) target += '#' + hashPart;
      window.location.href = target;
    }
  });
}


// 16. Homepage Live Search Handler (when #menu-grid-container is not present)
function initHomepageSearch() {
  if (document.getElementById('menu-grid-container')) return;
  const searchInput = document.getElementById('menu-search-input');
  const searchClear = document.getElementById('search-clear-btn');
  if (!searchInput) return;

  const anchor = document.querySelector('.category-nav-wrapper') || document.querySelector('main');
  let resultsSection = document.getElementById('homepage-search-results');
  if (!resultsSection && anchor) {
    resultsSection = document.createElement('section');
    resultsSection.id = 'homepage-search-results';
    resultsSection.className = 'container';
    resultsSection.style.display = 'none';
    resultsSection.style.marginTop = '1.5rem';
    resultsSection.innerHTML = '<div class="section-header"><span class="section-subtitle">Live Search</span><h2 class="section-title" id="hp-search-title">Search Results</h2></div><div class="food-grid" id="hp-search-grid"></div>';
    anchor.insertAdjacentElement('afterend', resultsSection);
  }

  const runSearch = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (searchClear) searchClear.style.display = q ? 'block' : 'none';
    if (!resultsSection) return;
    if (!q) {
      resultsSection.style.display = 'none';
      return;
    }
    const matches = KFC_MENU_DATA.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.itemsIncluded.some(inc => inc.toLowerCase().includes(q))
    );
    const titleEl = document.getElementById('hp-search-title');
    if (titleEl) titleEl.textContent = `${matches.length} Result${matches.length === 1 ? '' : 's'} for "${searchInput.value.trim()}"`;
    resultsSection.style.display = 'block';
    renderMenuGrid('hp-search-grid', matches);
  };

  searchInput.addEventListener('input', runSearch);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = searchInput.value.trim();
      if (q) {
        const isFile = window.location.protocol === 'file:';
        window.location.href = (isFile ? 'menu.html' : '/menu') + '?q=' + encodeURIComponent(q);
      }
    }
  });
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      runSearch();
    });
  }
}

// DOM Content Loaded Initializer
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAccordions();
  initBackToTop();
  initCurrencySwitcher();
  initLocalCleanUrlFallback();
  initHomepageSearch();
});
