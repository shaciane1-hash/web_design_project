const STORAGE = {
    cart: "skyescape-cart",
    accounts: "skyescape-demo-accounts",
    session: "skyescape-demo-session",
    theme: "skyescape-theme"
};

function readJson(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function writeJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

function formatPrice(value) {
    return new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
    }).format(value);
}

const packageCatalog = {
    "greek-islands": {
        name: "Greek Islands",
        price: 799,
        duration: "7 days / 6 nights",
        rating: "4.9 / 5",
        location: "Santorini, Naxos & Paros, Greece",
        image: "https://images.unsplash.com/photo-1518684079-3c830dcef090",
        imageAlt: "White buildings overlooking the Greek Islands",
        summary: "Island-hop at an easy pace, with time for bright-water swims, village walks, and long dinners by the coast.",
        includes: ["Six nights in locally owned hotels", "Daily breakfast", "Inter-island ferry tickets", "Two small-group island excursions", "Arrival transfer from Santorini port"],
        excludes: ["International flights", "Lunches and dinners", "Travel insurance and personal expenses"],
        itinerary: ["Arrive in Santorini and settle into your hotel", "Explore Santorini's villages and caldera paths", "Ferry to Naxos for a beach and old-town day", "Guided food walk and a free afternoon in Naxos", "Ferry to Paros and explore Naoussa", "Choose a swim stop or a relaxed island day", "Breakfast and departure from Paros"]
    },
    "dubai-escape": {
        name: "Dubai Luxury Escape",
        price: 1099,
        duration: "5 days / 4 nights",
        rating: "4.8 / 5",
        location: "Dubai, United Arab Emirates",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        imageAlt: "Dubai skyline at sunset",
        summary: "A polished city break combining comfortable stays, landmark views, and a guided desert evening.",
        includes: ["Four nights in a four-star city hotel", "Daily breakfast and hotel dinners", "Airport transfers", "Half-day city highlights tour", "Desert conservation experience with dinner"],
        excludes: ["International flights", "Lunches and personal expenses", "Optional attraction tickets not listed above"],
        itinerary: ["Arrive and transfer to your hotel", "Guided city highlights and free evening", "Choose a museum, beach, or pool day", "Desert conservation visit and dinner", "Breakfast and airport transfer"]
    },
    "rome-getaway": {
        name: "Rome Getaway",
        price: 649,
        duration: "4 days / 3 nights",
        rating: "4.7 / 5",
        location: "Rome, Italy",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
        imageAlt: "The Colosseum in Rome",
        summary: "A relaxed long weekend with a central base, ancient landmarks, and room to follow your appetite.",
        includes: ["Three nights in a central guesthouse", "Daily breakfast", "Airport train transfer credit", "Colosseum and Forum timed-entry ticket", "Small-group historic-centre walk"],
        excludes: ["Flights", "Lunches and dinners", "Local city tax payable at the hotel"],
        itinerary: ["Arrive and check in near the historic centre", "Colosseum, Forum, and a guided ancient-Rome walk", "A free day for galleries, piazzas, and neighborhood dining", "Breakfast and departure"]
    },
    "morocco-atlas": {
        name: "Morocco Medina & Atlas",
        price: 729,
        duration: "6 days / 5 nights",
        rating: "4.8 / 5",
        location: "Marrakech & Atlas Mountains, Morocco",
        image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70",
        imageAlt: "Marrakech market and architecture",
        summary: "Move from the lively lanes of Marrakech to mountain air and a quiet night in an Atlas foothill village.",
        includes: ["Five nights in riads and a mountain guesthouse", "Daily breakfast and two hosted dinners", "Airport transfer", "Guided Marrakech medina walk", "Private Atlas Mountains transfer"],
        excludes: ["International flights", "Most lunches and dinners", "Optional hammam treatments"],
        itinerary: ["Arrive in Marrakech and settle into the riad", "Guided medina walk and free afternoon", "Visit gardens and local craft studios", "Drive to the Atlas foothills for a village walk", "Return to Marrakech via scenic mountain stops", "Breakfast and departure"]
    },
    "iceland-lights": {
        name: "Iceland Northern Lights",
        price: 1349,
        duration: "5 days / 4 nights",
        rating: "4.8 / 5",
        location: "Reykjavik & South Coast, Iceland",
        image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae",
        imageAlt: "Waterfall and volcanic landscape in Iceland",
        summary: "A compact winter escape with a Reykjavik base, south-coast scenery, and flexible evenings for aurora watching.",
        includes: ["Four nights in a Reykjavik hotel", "Daily breakfast", "Airport coach transfers", "South Coast small-group day tour", "Sky Lagoon admission"],
        excludes: ["Flights", "Aurora sightings, which depend on weather and conditions", "Meals beyond breakfast"],
        itinerary: ["Arrive and explore Reykjavik", "South Coast waterfalls and black-sand beach tour", "Free city day with a geothermal lagoon visit", "Flexible evening for an optional aurora excursion", "Breakfast and airport transfer"]
    },
    "kenya-safari": {
        name: "Kenya Safari Week",
        price: 1899,
        duration: "7 days / 6 nights",
        rating: "4.9 / 5",
        location: "Nairobi & Maasai Mara, Kenya",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5",
        imageAlt: "Elephants on an African safari",
        summary: "A small-group safari built around guided game drives, comfortable lodges, and respectful wildlife viewing.",
        includes: ["Six nights in safari lodges", "Full board while on safari", "Park entry fees", "Shared game drives with a local guide", "Ground transfers from Nairobi"],
        excludes: ["International flights", "Nairobi hotel night before the safari", "Visa, vaccinations, insurance, and guide gratuities"],
        itinerary: ["Meet your group in Nairobi and travel to the reserve", "Morning and afternoon game drives", "Full day in the reserve with a picnic lunch", "Guided community visit and afternoon drive", "Scenic transfer to a second lodge", "Final morning drive and return toward Nairobi", "Breakfast and onward travel"]
    },
    "bali-recharge": {
        name: "Bali Recharge",
        price: 1099,
        duration: "7 days / 6 nights",
        rating: "4.8 / 5",
        location: "Ubud & Sanur, Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        imageAlt: "Tropical shoreline in Bali",
        summary: "Balance a green Ubud stay with quiet beach time, gentle guided outings, and space to set your own pace.",
        includes: ["Six nights split between Ubud and Sanur", "Daily breakfast", "Airport transfers", "Guided rice-terrace and temple visit", "One 60-minute spa treatment"],
        excludes: ["International flights", "Lunches and dinners", "Optional activities and personal expenses"],
        itinerary: ["Arrive and transfer to Ubud", "Free day for the pool, cafés, or a walk", "Guided temple and rice-terrace visit", "Transfer to Sanur with a stop en route", "Free beach day and included spa treatment", "Optional snorkeling or a relaxed local day", "Breakfast and airport transfer"]
    },
    "paris-weekend": {
        name: "Paris Long Weekend",
        price: 899,
        duration: "4 days / 3 nights",
        rating: "4.8 / 5",
        location: "Paris, France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        imageAlt: "Paris rooftops and the Eiffel Tower",
        summary: "A walkable city stay with time for the big galleries, neighborhood cafés, and a guided local perspective.",
        includes: ["Three nights in a Left Bank hotel", "Daily breakfast", "Museum pass for two days", "Small-group neighborhood walk", "Airport rail transfer credit"],
        excludes: ["Flights", "Lunches and dinners", "Optional evening shows and personal expenses"],
        itinerary: ["Arrive, check in, and take an easy Seine-side walk", "Guided neighborhood walk and museum visit", "Choose a second gallery or explore local markets", "Breakfast and departure"]
    },
    "tokyo-after-dark": {
        name: "Tokyo After Dark",
        price: 1299,
        duration: "6 days / 5 nights",
        rating: "4.9 / 5",
        location: "Tokyo, Japan",
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
        imageAlt: "Tokyo street beneath city lights",
        summary: "A first Tokyo visit balancing late-night food and neon streets with quiet gardens and local neighborhoods.",
        includes: ["Five nights in a Shinjuku hotel", "Daily breakfast", "Five-day city transit pass", "Guided evening food walk", "Airport rail transfer"],
        excludes: ["Flights", "Most lunches and dinners", "Optional attraction tickets and personal expenses"],
        itinerary: ["Arrive and check in near Shinjuku", "Explore Shinjuku and a guided evening food walk", "Visit Meiji Shrine and Harajuku", "Choose a museum, market, or day trip", "Explore Asakusa and a riverside neighborhood", "Breakfast and departure"]
    }
};

const destinationCatalog = {
    bali: {
        name: "Bali",
        country: "Indonesia",
        continent: "Asia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        imageAlt: "Palm-lined tropical shoreline in Bali",
        intro: "Pair temple visits and green inland landscapes with a slower stretch of beach time. Ubud and Sanur make an easy first two-stop itinerary.",
        highlights: ["Walk through Ubud's rice terraces and art markets", "Visit a water temple with a local guide", "Set aside an unplanned day on the coast"],
        bestTime: "April to October is generally drier; expect warmer, wetter days from November to March.",
        flightQuery: "destination=Bali",
        hotelQuery: "Bali",
        packageQuery: "Bali"
    },
    paris: {
        name: "Paris",
        country: "France",
        continent: "Europe",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        imageAlt: "Paris rooftops and the Eiffel Tower",
        intro: "A city best explored by neighborhood: make room for a gallery, a market, an unhurried café stop, and a walk beside the Seine.",
        highlights: ["Explore the Louvre or Musée d'Orsay", "Walk between the Marais, Île de la Cité, and the river", "Try a neighborhood bakery away from the busiest sights"],
        bestTime: "Late spring and early autumn bring mild weather; summer is lively and busier.",
        flightQuery: "destination=Paris",
        hotelQuery: "Paris",
        packageQuery: "Paris"
    },
    dubai: {
        name: "Dubai",
        country: "United Arab Emirates",
        continent: "Asia",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        imageAlt: "Dubai skyline at sunset",
        intro: "Balance the city's landmark architecture and waterfront neighborhoods with a slower desert evening and time to cool off between outings.",
        highlights: ["Explore the creek and historic Al Fahidi district", "Choose a guided desert conservation visit", "Plan indoor attractions for the warmest part of the day"],
        bestTime: "November to March is usually more comfortable outdoors; summer days are extremely hot.",
        flightQuery: "origin=Dubai",
        hotelQuery: "Dubai",
        packageQuery: "Dubai"
    },
    tokyo: {
        name: "Tokyo",
        country: "Japan",
        continent: "Asia",
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
        imageAlt: "Tokyo street beneath city lights",
        intro: "Move between distinct city neighborhoods, small food counters, expansive parks, and shrines tucked into the urban rhythm.",
        highlights: ["Start early at Meiji Shrine and nearby Harajuku", "Browse the streets and food stalls of Asakusa", "Take an evening to explore Shinjuku or Shibuya"],
        bestTime: "Spring and autumn are popular for comfortable temperatures; summer is hot and humid.",
        flightQuery: "origin=Tokyo",
        hotelQuery: "Tokyo",
        packageQuery: "Tokyo"
    },
    rome: {
        name: "Rome",
        country: "Italy",
        continent: "Europe",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
        imageAlt: "The Colosseum in Rome",
        intro: "Give the ancient landmarks time, then slow the pace in the piazzas and neighborhood trattorias that make Rome feel lived in.",
        highlights: ["Book a timed visit to the Colosseum and Forum", "Walk the historic center early or after dusk", "Leave an evening open for a local dinner"],
        bestTime: "April to June and September to October are usually pleasant; midsummer is hot.",
        flightQuery: "destination=Rome",
        hotelQuery: "Rome",
        packageQuery: "Rome"
    },
    reykjavik: {
        name: "Reykjavik & the South Coast",
        country: "Iceland",
        continent: "Europe",
        image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae",
        imageAlt: "Icelandic waterfall and volcanic landscape",
        intro: "Use Reykjavik as a comfortable base for geothermal bathing and museums, then plan a full day for the south-coast waterfalls and black-sand shore.",
        highlights: ["Explore Reykjavik's harbor and local pools", "Visit south-coast waterfalls with a weather-aware guide", "Keep flexible evenings for seasonal sky conditions"],
        bestTime: "Summer has long daylight for road trips; winter brings darker evenings but aurora sightings are never guaranteed.",
        flightQuery: "origin=Reykjavik",
        hotelQuery: "Reykjavik",
        packageQuery: "Iceland"
    }
};

const hotelCatalog = {
    "stay-bali-palm-cove": { name: "Palm Cove Retreat", location: "Ubud, Indonesia · Asia", type: "Resort", price: 168, rating: "4.8", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d", imageAlt: "Resort pool surrounded by palms in Bali", overview: "Open-air suites and a quiet garden pool make this a restful base between Ubud walks.", room: "Garden-view king room, sleeps two", amenities: ["Breakfast included", "Garden pool", "Wi-Fi", "Air conditioning"], policy: "Check-in from 15:00. Free cancellation up to 5 days before arrival.", destinationId: "bali" },
    "stay-tokyo-shinjuku": { name: "Shinjuku City Hotel", location: "Tokyo, Japan · Asia", type: "Hotel", price: 142, rating: "4.5", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb", imageAlt: "Modern city hotel with illuminated windows", overview: "Compact design rooms near rail links, restaurants, and late-night city life.", room: "Standard double room, sleeps two", amenities: ["Wi-Fi", "24-hour reception", "Laundry room", "Rail station nearby"], policy: "Check-in from 15:00. Free cancellation up to 3 days before arrival.", destinationId: "tokyo" },
    "stay-dubai-marina": { name: "Marina View Suites", location: "Dubai, UAE · Asia", type: "Suites", price: 235, rating: "4.7", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945", imageAlt: "Luxury hotel pool overlooking a city", overview: "Spacious rooms close to the waterfront promenade, with a rooftop pool for a slower afternoon.", room: "One-bedroom marina suite, sleeps two", amenities: ["Rooftop pool", "Wi-Fi", "Kitchenette", "Fitness room"], policy: "Check-in from 15:00. Free cancellation up to 5 days before arrival.", destinationId: "dubai" },
    "stay-paris-left-bank": { name: "Left Bank House", location: "Paris, France · Europe", type: "Boutique", price: 219, rating: "4.6", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791", imageAlt: "Elegant boutique hotel room in Paris", overview: "A calm, art-filled base a short walk from cafés, galleries, and the river.", room: "Classic double room, sleeps two", amenities: ["Breakfast included", "Wi-Fi", "24-hour reception", "Metro nearby"], policy: "Check-in from 14:00. Free cancellation up to 3 days before arrival.", destinationId: "paris" },
    "stay-rome-trastevere": { name: "Trastevere Rooms", location: "Rome, Italy · Europe", type: "Guesthouse", price: 156, rating: "4.4", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32", imageAlt: "Warm boutique hotel bedroom in Rome", overview: "Characterful rooms in a lively neighborhood close to trattorias and riverside walks.", room: "Classic double room, sleeps two", amenities: ["Wi-Fi", "Air conditioning", "Local breakfast nearby", "Walkable dining"], policy: "Check-in from 14:00. Free cancellation up to 3 days before arrival.", destinationId: "rome" },
    "stay-santorini-caldera": { name: "Caldera House", location: "Santorini, Greece · Europe", type: "Guesthouse", price: 318, rating: "4.9", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff", imageAlt: "Whitewashed hotel overlooking Santorini's caldera", overview: "Bright island rooms with a terrace for long views over the caldera.", room: "Caldera-view double room, sleeps two", amenities: ["Breakfast included", "Terrace", "Wi-Fi", "Port transfer on request"], policy: "Check-in from 15:00. Free cancellation up to 7 days before arrival." },
    "stay-nairobi-acacia": { name: "Acacia Garden Lodge", location: "Nairobi, Kenya · Africa", type: "Lodge", price: 129, rating: "4.5", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6", imageAlt: "Lodge pool surrounded by leafy gardens", overview: "A green, restful city base with a garden courtyard and locally inspired dining.", room: "Garden double room, sleeps two", amenities: ["Breakfast included", "Garden courtyard", "Wi-Fi", "Airport transfer on request"], policy: "Check-in from 14:00. Free cancellation up to 3 days before arrival." },
    "stay-cape-town-harbour": { name: "Harbour House", location: "Cape Town, South Africa · Africa", type: "Boutique", price: 184, rating: "4.7", image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c", imageAlt: "Coastal boutique hotel in Cape Town", overview: "An easy base for the waterfront, mountain trails, and neighborhood cafés.", room: "Harbor-view queen room, sleeps two", amenities: ["Breakfast included", "Wi-Fi", "Outdoor terrace", "Secure parking"], policy: "Check-in from 15:00. Free cancellation up to 5 days before arrival." },
    "stay-new-york-midtown": { name: "Midtown Loft Hotel", location: "New York, USA · North America", type: "Hotel", price: 279, rating: "4.3", image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a", imageAlt: "Modern boutique hotel room in New York", overview: "Well-connected city rooms with a bright lounge and a neighborhood café.", room: "Queen loft room, sleeps two", amenities: ["Wi-Fi", "24-hour reception", "Fitness room", "Subway nearby"], policy: "Check-in from 16:00. Free cancellation up to 3 days before arrival." },
    "stay-vancouver-cedar": { name: "Cedar Quay", location: "Vancouver, Canada · North America", type: "Suites", price: 205, rating: "4.6", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427", imageAlt: "Bright contemporary hotel suite in Vancouver", overview: "Quiet suites between the waterfront, city parks, and local markets.", room: "Studio suite, sleeps two", amenities: ["Kitchenette", "Wi-Fi", "Bike storage", "Waterfront nearby"], policy: "Check-in from 15:00. Free cancellation up to 5 days before arrival." },
    "stay-buenos-aires-palermo": { name: "Palermo Garden Hotel", location: "Buenos Aires, Argentina · South America", type: "Boutique", price: 118, rating: "4.5", image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78", imageAlt: "Garden courtyard at a Buenos Aires hotel", overview: "Leafy courtyard rooms near bookshops, restaurants, and late-night tango.", room: "Courtyard queen room, sleeps two", amenities: ["Breakfast included", "Garden courtyard", "Wi-Fi", "Local dining nearby"], policy: "Check-in from 14:00. Free cancellation up to 3 days before arrival." },
    "stay-sydney-harbour": { name: "Harbour Light Hotel", location: "Sydney, Australia · Oceania", type: "Hotel", price: 248, rating: "4.7", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb", imageAlt: "Contemporary harbour-side hotel in Sydney", overview: "Relaxed rooms with quick connections to the harbour and city beaches.", room: "Harbour-view queen room, sleeps two", amenities: ["Breakfast included", "Wi-Fi", "Fitness room", "Ferry terminal nearby"], policy: "Check-in from 15:00. Free cancellation up to 5 days before arrival." },
    "stay-reykjavik-harbor": { name: "Old Harbour Guesthouse", location: "Reykjavik, Iceland · Europe", type: "Guesthouse", price: 174, rating: "4.6", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", imageAlt: "Colorful Reykjavik rooftops beneath open skies", overview: "A warm, practical base near the harbor, local pools, and central Reykjavik cafés.", room: "Comfort double room, sleeps two", amenities: ["Breakfast included", "Wi-Fi", "Shared lounge", "Central harbor location"], policy: "Check-in from 15:00. Free cancellation up to 5 days before arrival.", destinationId: "reykjavik" }
};

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = (() => {
    try {
        return localStorage.getItem(STORAGE.theme);
    } catch {
        return null;
    }
})();
const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;

function setTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    if (!themeToggle) return;

    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    themeToggle.setAttribute("aria-pressed", String(isDark));
}

setTheme(savedTheme ? savedTheme === "dark" : prefersDark);
themeToggle?.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    try {
        localStorage.setItem(STORAGE.theme, isDark ? "dark" : "light");
    } catch {
        // The theme still works for the current page if storage is unavailable.
    }
    setTheme(isDark);
});

function getCart() {
    const cart = readJson(STORAGE.cart, []);
    if (!Array.isArray(cart)) return [];

    return cart.filter(item => item && typeof item.id === "string")
        .map(item => ({
            id: item.id,
            name: String(item.name || "Trip"),
            price: Math.max(0, Number(item.price) || 0),
            unit: String(item.unit || "person"),
            quantity: Math.min(20, Math.max(1, Number(item.quantity) || 1))
        }));
}

function updateCart() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.querySelectorAll("[data-cart-count]").forEach(element => {
        element.textContent = String(count);
    });
    document.querySelectorAll(".cart-total").forEach(element => {
        element.textContent = formatPrice(total);
    });

    const cartContainer = document.querySelector("#cart-items");
    if (cartContainer) {
        cartContainer.replaceChildren();
        cart.forEach(item => {
            const row = document.createElement("article");
            row.className = "cart-row";
            row.dataset.productId = item.id;

            const details = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = item.name;
            const price = document.createElement("p");
            price.className = "item-price";
            price.textContent = `${formatPrice(item.price)} per ${item.unit}`;
            const remove = document.createElement("button");
            remove.className = "remove-item";
            remove.type = "button";
            remove.dataset.cartAction = "remove";
            remove.textContent = "Remove";
            details.append(title, price, remove);

            const quantity = document.createElement("div");
            quantity.className = "quantity-control";
            const decrease = document.createElement("button");
            decrease.type = "button";
            decrease.dataset.cartAction = "decrease";
            decrease.setAttribute("aria-label", `Remove one ${item.name}`);
            decrease.textContent = "−";
            const countLabel = document.createElement("span");
            countLabel.textContent = String(item.quantity);
            const increase = document.createElement("button");
            increase.type = "button";
            increase.dataset.cartAction = "increase";
            increase.setAttribute("aria-label", `Add one ${item.name}`);
            increase.textContent = "+";
            quantity.append(decrease, countLabel, increase);

            const lineTotal = document.createElement("strong");
            lineTotal.textContent = formatPrice(item.price * item.quantity);
            row.append(details, quantity, lineTotal);
            cartContainer.append(row);
        });

        const emptyState = document.querySelector("#empty-cart");
        if (emptyState) emptyState.hidden = cart.length > 0;
        const checkoutLink = document.querySelector("#checkout-link");
        if (checkoutLink) checkoutLink.hidden = cart.length === 0;
    }

    const checkoutItems = document.querySelector("#checkout-items");
    if (checkoutItems) {
        checkoutItems.replaceChildren();
        cart.forEach(item => {
            const line = document.createElement("div");
            line.className = "checkout-item";
            const name = document.createElement("span");
            name.textContent = `${item.name} × ${item.quantity}`;
            const price = document.createElement("strong");
            price.textContent = formatPrice(item.price * item.quantity);
            line.append(name, price);
            checkoutItems.append(line);
        });
    }
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    const cart = getCart();
    const id = button.dataset.productId;
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity = Math.min(20, existing.quantity + 1);
    } else {
        cart.push({
            id,
            name: button.dataset.productName || "Trip",
            price: Number(button.dataset.productPrice) || 0,
            unit: button.dataset.productUnit || "person",
            quantity: 1
        });
    }

    if (writeJson(STORAGE.cart, cart)) {
        updateCart();
        const label = button.textContent;
        button.textContent = "Added";
        window.setTimeout(() => { button.textContent = label; }, 1200);
    } else {
        alert("Browser storage is unavailable. The cart could not be saved.");
    }
});

document.querySelector("#cart-items")?.addEventListener("click", event => {
    const actionButton = event.target.closest("[data-cart-action]");
    if (!actionButton) return;

    const row = actionButton.closest(".cart-row");
    const cart = getCart();
    const item = cart.find(entry => entry.id === row?.dataset.productId);
    if (!item) return;

    if (actionButton.dataset.cartAction === "remove" ||
        (actionButton.dataset.cartAction === "decrease" && item.quantity === 1)) {
        writeJson(STORAGE.cart, cart.filter(entry => entry.id !== item.id));
    } else if (actionButton.dataset.cartAction === "decrease") {
        item.quantity -= 1;
        writeJson(STORAGE.cart, cart);
    } else if (actionButton.dataset.cartAction === "increase") {
        item.quantity = Math.min(20, item.quantity + 1);
        writeJson(STORAGE.cart, cart);
    }

    updateCart();
});

function setFormMessage(form, message) {
    const output = form.querySelector(".form-message");
    if (output) output.textContent = message;
}

function redirectAfterAuth() {
    const next = new URLSearchParams(window.location.search).get("next");
    const allowedPages = ["payment.html", "account.html", "index.html"];
    window.location.href = allowedPages.includes(next) ? next : "account.html";
}

function bytesToHex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
    return new Uint8Array(hex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
}

async function hashPassword(password, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
    const result = await crypto.subtle.deriveBits({
        name: "PBKDF2",
        salt,
        iterations: 120000,
        hash: "SHA-256"
    }, key, 256);
    return bytesToHex(new Uint8Array(result));
}

document.querySelector("#signup-form")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    const confirmation = form.elements.confirm.value;

    if (password !== confirmation) {
        setFormMessage(form, "Those passwords do not match.");
        return;
    }

    const accounts = readJson(STORAGE.accounts, []);
    if (accounts.some(account => account.email === email)) {
        setFormMessage(form, "An account with that email already exists in this browser.");
        return;
    }

    try {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const passwordHash = await hashPassword(password, salt);
        accounts.push({ name, email, salt: bytesToHex(salt), passwordHash });

        if (!writeJson(STORAGE.accounts, accounts) ||
            !writeJson(STORAGE.session, { name, email })) {
            setFormMessage(form, "Browser storage is unavailable. Try serving the prototype from localhost.");
            return;
        }
        redirectAfterAuth();
    } catch {
        setFormMessage(form, "Demo sign-up needs Web Crypto. Open this prototype through localhost in a modern browser.");
    }
});

document.querySelector("#login-form")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    const account = readJson(STORAGE.accounts, []).find(entry => entry.email === email);

    if (!account) {
        setFormMessage(form, "No matching demo account was found in this browser.");
        return;
    }

    try {
        const passwordHash = await hashPassword(password, hexToBytes(account.salt));
        if (passwordHash !== account.passwordHash) {
            setFormMessage(form, "That password does not match this demo account.");
            return;
        }
        if (!writeJson(STORAGE.session, { name: account.name, email: account.email })) {
            setFormMessage(form, "Browser storage is unavailable. Try serving the prototype from localhost.");
            return;
        }
        redirectAfterAuth();
    } catch {
        setFormMessage(form, "Demo sign-in needs Web Crypto. Open this prototype through localhost in a modern browser.");
    }
});

const account = readJson(STORAGE.session, null);
const accountDetails = document.querySelector("#account-details");
if (accountDetails) {
    const accountEmpty = document.querySelector("#account-empty");
    if (account) {
        accountDetails.hidden = false;
        accountEmpty.hidden = true;
        document.querySelector("#account-name").textContent = account.name;
        document.querySelector("#account-email").textContent = account.email;
    }
}

document.querySelector("#logout-button")?.addEventListener("click", () => {
    try {
        localStorage.removeItem(STORAGE.session);
    } catch {
        // The account view still returns to its signed-out state.
    }
    window.location.href = "index.html";
});

const paymentForm = document.querySelector("#payment-form");
if (paymentForm) {
    const authRequired = document.querySelector("#auth-required");
    if (!account) {
        authRequired.hidden = false;
        paymentForm.hidden = true;
        authRequired.querySelector("a").href = `login.html?next=${encodeURIComponent("payment.html")}`;
    } else {
        paymentForm.elements.name.value = account.name;
        paymentForm.elements.email.value = account.email;
    }
}

paymentForm?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const cart = getCart();
    if (cart.length === 0) {
        setFormMessage(form, "Your cart is empty. Add a trip before checkout.");
        return;
    }

    const cardNumber = form.elements["card-number"].value.replace(/\D/g, "");
    const securityCode = form.elements.cvc.value.trim();
    const expiry = form.elements.expiry.value.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    const output = document.querySelector("#payment-message");

    if (cardNumber.length < 13 || cardNumber.length > 19 || !/^\d{3,4}$/.test(securityCode) || !expiry) {
        output.textContent = "Enter test-only card details in the requested formats.";
        return;
    }

    const expiryMonth = Number(expiry[1]);
    const expiryYear = 2000 + Number(expiry[2]);
    const now = new Date();
    if (expiryYear < now.getFullYear() ||
        (expiryYear === now.getFullYear() && expiryMonth < now.getMonth() + 1)) {
        output.textContent = "The test expiry date must be in the future.";
        return;
    }

    writeJson(STORAGE.cart, []);
    updateCart();
    form.reset();
    output.textContent = "Demo order complete. No payment was processed and your card details were not saved.";
});

document.querySelector("#contact-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormMessage(form, "Thanks. This prototype does not send or store messages.");
    form.reset();
});

const packageDetail = document.querySelector("#package-detail");
if (packageDetail) {
    const packageId = new URLSearchParams(window.location.search).get("id");
    const selectedPackage = packageCatalog[packageId];

    if (!selectedPackage) {
        packageDetail.hidden = true;
        document.querySelector("#package-not-found").hidden = false;
    } else {
        document.title = `${selectedPackage.name} | SkyEscape`;
        const hero = document.createElement("div");
        hero.className = "package-detail-hero";

        const image = document.createElement("img");
        image.className = "package-detail-image";
        image.src = selectedPackage.image;
        image.alt = selectedPackage.imageAlt;
        image.loading = "lazy";

        const copy = document.createElement("div");
        copy.className = "package-detail-copy";
        const eyebrow = document.createElement("p");
        eyebrow.className = "eyebrow";
        eyebrow.textContent = "Package overview";
        const title = document.createElement("h1");
        title.textContent = selectedPackage.name;
        const summary = document.createElement("p");
        summary.textContent = selectedPackage.summary;

        const meta = document.createElement("div");
        meta.className = "package-detail-meta";
        [selectedPackage.duration, selectedPackage.location, `Guest rating ${selectedPackage.rating}`].forEach(value => {
            const item = document.createElement("span");
            item.textContent = value;
            meta.append(item);
        });

        const purchase = document.createElement("div");
        purchase.className = "package-detail-purchase";
        const price = document.createElement("strong");
        price.textContent = `${formatPrice(selectedPackage.price)} / person`;
        const addButton = document.createElement("button");
        addButton.type = "button";
        addButton.dataset.addToCart = "";
        addButton.dataset.productId = packageId;
        addButton.dataset.productName = selectedPackage.name;
        addButton.dataset.productPrice = String(selectedPackage.price);
        addButton.dataset.productUnit = "person";
        addButton.textContent = "Add package to cart";
        purchase.append(price, addButton);
        copy.append(eyebrow, title, summary, meta, purchase);
        hero.append(image, copy);

        const sections = document.createElement("div");
        sections.className = "package-detail-sections";
        const makeSection = (heading, values, ordered = false) => {
            const section = document.createElement("section");
            section.className = "package-detail-section";
            const sectionHeading = document.createElement("h2");
            sectionHeading.textContent = heading;
            const list = document.createElement(ordered ? "ol" : "ul");
            values.forEach(value => {
                const listItem = document.createElement("li");
                listItem.textContent = value;
                list.append(listItem);
            });
            section.append(sectionHeading, list);
            return section;
        };

        sections.append(
            makeSection("Included in your package", selectedPackage.includes),
            makeSection("Not included", selectedPackage.excludes),
            makeSection("Day-by-day itinerary", selectedPackage.itinerary, true)
        );
        packageDetail.append(hero, sections);
    }
}

const destinationDetail = document.querySelector("#destination-detail");
if (destinationDetail) {
    const destinationId = new URLSearchParams(window.location.search).get("id");
    const destination = destinationCatalog[destinationId];

    if (!destination) {
        destinationDetail.hidden = true;
        document.querySelector("#destination-not-found").hidden = false;
    } else {
        document.title = `${destination.name} Guide | SkyEscape`;
        const hero = document.createElement("div");
        hero.className = "package-detail-hero destination-detail-hero";
        const image = document.createElement("img");
        image.className = "package-detail-image";
        image.src = destination.image;
        image.alt = destination.imageAlt;
        const copy = document.createElement("div");
        copy.className = "package-detail-copy";
        const eyebrow = document.createElement("p");
        eyebrow.className = "eyebrow";
        eyebrow.textContent = `${destination.country} · ${destination.continent}`;
        const heading = document.createElement("h1");
        heading.textContent = destination.name;
        const intro = document.createElement("p");
        intro.textContent = destination.intro;
        const bestTime = document.createElement("p");
        bestTime.className = "destination-best-time";
        bestTime.textContent = `When to go: ${destination.bestTime}`;
        copy.append(eyebrow, heading, intro, bestTime);
        hero.append(image, copy);

        const options = document.createElement("nav");
        options.className = "related-travel-links";
        options.setAttribute("aria-label", `Plan a trip to ${destination.name}`);
        [
            { label: "Compare flights", href: `flights.html?${destination.flightQuery}` },
            { label: "Find a stay", href: `hotels.html?location=${encodeURIComponent(destination.hotelQuery)}` },
            { label: "Explore packages", href: `packages.html?search=${encodeURIComponent(destination.packageQuery)}` }
        ].forEach(option => {
            const link = document.createElement("a");
            link.className = "primary-link";
            link.href = option.href;
            link.textContent = option.label;
            options.append(link);
        });

        const highlightsSection = document.createElement("section");
        highlightsSection.className = "package-detail-section destination-highlights";
        const highlightsHeading = document.createElement("h2");
        highlightsHeading.textContent = "A few ways to explore";
        const highlights = document.createElement("ul");
        destination.highlights.forEach(value => {
            const item = document.createElement("li");
            item.textContent = value;
            highlights.append(item);
        });
        highlightsSection.append(highlightsHeading, highlights);
        destinationDetail.append(hero, options, highlightsSection);
    }
}

const hotelDetail = document.querySelector("#hotel-detail");
if (hotelDetail) {
    const hotelId = new URLSearchParams(window.location.search).get("id");
    const stay = hotelCatalog[hotelId];

    if (!stay) {
        hotelDetail.hidden = true;
        document.querySelector("#hotel-not-found").hidden = false;
    } else {
        document.title = `${stay.name} | SkyEscape`;
        const hero = document.createElement("div");
        hero.className = "package-detail-hero hotel-detail-hero";
        const image = document.createElement("img");
        image.className = "package-detail-image";
        image.src = stay.image;
        image.alt = stay.imageAlt;
        const copy = document.createElement("div");
        copy.className = "package-detail-copy";
        const eyebrow = document.createElement("p");
        eyebrow.className = "eyebrow";
        eyebrow.textContent = `${stay.location} · ${stay.type}`;
        const heading = document.createElement("h1");
        heading.textContent = stay.name;
        const rating = document.createElement("p");
        rating.className = "hotel-rating";
        rating.textContent = `★ ${stay.rating} guest rating`;
        const overview = document.createElement("p");
        overview.textContent = stay.overview;
        const purchase = document.createElement("div");
        purchase.className = "package-detail-purchase";
        const price = document.createElement("strong");
        price.textContent = `${formatPrice(stay.price)} / room / night`;
        const addButton = document.createElement("button");
        addButton.type = "button";
        addButton.dataset.addToCart = "";
        addButton.dataset.productId = hotelId;
        addButton.dataset.productName = `${stay.name}, ${stay.location.split(" · ")[0]}`;
        addButton.dataset.productPrice = String(stay.price);
        addButton.dataset.productUnit = "night";
        addButton.textContent = "Add stay to cart";
        purchase.append(price, addButton);
        copy.append(eyebrow, heading, rating, overview, purchase);
        hero.append(image, copy);

        const detailSections = document.createElement("div");
        detailSections.className = "package-detail-sections hotel-detail-sections";
        const createSection = (title, items) => {
            const section = document.createElement("section");
            section.className = "package-detail-section";
            const sectionHeading = document.createElement("h2");
            sectionHeading.textContent = title;
            const list = document.createElement("ul");
            items.forEach(value => {
                const item = document.createElement("li");
                item.textContent = value;
                list.append(item);
            });
            section.append(sectionHeading, list);
            return section;
        };

        detailSections.append(
            createSection("Room details", [stay.room, "Rates are shown per room, per night."]),
            createSection("Amenities", stay.amenities),
            createSection("Arrival and cancellation", [stay.policy])
        );

        const relatedLinks = document.createElement("nav");
        relatedLinks.className = "related-travel-links hotel-related-links";
        relatedLinks.setAttribute("aria-label", "Explore nearby travel options");
        const staysLink = document.createElement("a");
        staysLink.href = `hotels.html?location=${encodeURIComponent(stay.location.split(",")[0])}`;
        staysLink.textContent = "More stays nearby";
        staysLink.className = "text-link";
        relatedLinks.append(staysLink);
        if (stay.destinationId) {
            const destinationLink = document.createElement("a");
            destinationLink.href = `destination.html?id=${stay.destinationId}`;
            destinationLink.textContent = "Explore the destination";
            destinationLink.className = "text-link";
            relatedLinks.append(destinationLink);
        }

        hotelDetail.append(hero, detailSections, relatedLinks);
    }
}

const searchButton = document.querySelector(".booking-box button");
searchButton?.addEventListener("click", () => {
    const origin = document.querySelector('.booking-box input[name="origin"]').value.trim();
    const destination = document.querySelector('.booking-box input[name="destination"]').value.trim();
    if (!destination) {
        alert("Please enter a destination.");
        return;
    }

    const search = new URLSearchParams({ destination });
    if (origin) search.set("origin", origin);
    document.querySelectorAll('.booking-box input[type="date"]').forEach(input => {
        if (input.value) search.set(input.name, input.value);
    });
    const travellers = document.querySelector(".booking-box select").value;
    if (travellers !== "Travellers") search.set("travellers", travellers);
    window.location.href = `flights.html?${search}`;
});

const flightFilters = document.querySelector("#flight-filters");
if (flightFilters) {
    const params = new URLSearchParams(window.location.search);
    flightFilters.elements.origin.value = params.get("origin") || "";
    flightFilters.elements.destination.value = params.get("destination") || "";

    const departure = params.get("departure");
    const returnDate = params.get("return");
    const travellers = params.get("travellers");
    const context = document.querySelector("#flight-search-context");
    const searchDetails = [];
    if (departure) searchDetails.push(`Departing ${departure}`);
    if (returnDate) searchDetails.push(`returning ${returnDate}`);
    if (travellers) searchDetails.push(travellers);
    context.textContent = searchDetails.length
        ? `${searchDetails.join(" · ")} · sample fares only, not live availability.`
        : "Sample fares are per person, one-way, and not live availability.";

    const flightList = document.querySelector("#flight-results");
    const flightCards = [...flightList.querySelectorAll("[data-flight-card]")];
    const fareInput = flightFilters.elements.maxPrice;
    const fareOutput = document.querySelector("#fare-output");
    const flightCount = document.querySelector("#flight-count");
    const emptyFlights = document.querySelector("#flight-empty");

    function applyFlightFilters() {
        const origin = flightFilters.elements.origin.value.trim().toLowerCase();
        const destination = flightFilters.elements.destination.value.trim().toLowerCase();
        const continent = flightFilters.elements.continent.value;
        const airline = flightFilters.elements.airline.value;
        const maxPrice = Number(fareInput.value);
        const sort = flightFilters.elements.sort.value;

        const visibleFlights = flightCards.filter(card => {
            const matchesOrigin = card.dataset.origin.toLowerCase().includes(origin);
            const matchesDestination = card.dataset.destination.toLowerCase().includes(destination);
            const matchesContinent = !continent || card.dataset.continent === continent;
            const matchesAirline = !airline || card.dataset.airline === airline;
            const matchesPrice = Number(card.dataset.price) <= maxPrice;
            return matchesOrigin && matchesDestination && matchesContinent && matchesAirline && matchesPrice;
        });

        visibleFlights.sort((first, second) => {
            if (sort === "price-desc") return Number(second.dataset.price) - Number(first.dataset.price);
            if (sort === "duration-asc") return Number(first.dataset.duration) - Number(second.dataset.duration);
            return Number(first.dataset.price) - Number(second.dataset.price);
        });

        visibleFlights.forEach(card => flightList.append(card));
        flightCards.forEach(card => { card.hidden = !visibleFlights.includes(card); });
        flightCount.textContent = `${visibleFlights.length} sample flight${visibleFlights.length === 1 ? "" : "s"}`;
        emptyFlights.hidden = visibleFlights.length > 0;
        fareOutput.textContent = formatPrice(maxPrice);
    }

    flightFilters.addEventListener("input", applyFlightFilters);
    flightFilters.addEventListener("change", applyFlightFilters);
    flightFilters.addEventListener("submit", event => {
        event.preventDefault();
        applyFlightFilters();
    });
    flightFilters.addEventListener("reset", () => window.setTimeout(applyFlightFilters, 0));
    applyFlightFilters();
}

const hotelFilters = document.querySelector("#hotel-filters");
if (hotelFilters) {
    const hotelList = document.querySelector("#hotel-results");
    const hotelCards = [...hotelList.querySelectorAll("[data-hotel-card]")];
    const hotelParams = new URLSearchParams(window.location.search);
    hotelFilters.elements.location.value = hotelParams.get("location") || "";
    hotelFilters.elements.continent.value = hotelParams.get("continent") || "";
    const maxPriceInput = hotelFilters.elements.maxPrice;
    const priceOutput = document.querySelector("#hotel-price-output");
    const hotelCount = document.querySelector("#hotel-count");
    const emptyHotels = document.querySelector("#hotel-empty");

    hotelCards.forEach(card => {
        const button = card.querySelector("[data-add-to-cart]");
        const hotelId = button?.dataset.productId;
        if (!button || !hotelCatalog[hotelId]) return;

        const detailUrl = `hotel.html?id=${encodeURIComponent(hotelId)}`;
        const image = card.querySelector("img");
        const imageLink = document.createElement("a");
        imageLink.className = "hotel-image-link";
        imageLink.href = detailUrl;
        image.before(imageLink);
        imageLink.append(image);

        const heading = card.querySelector("h2");
        const nameLink = document.createElement("a");
        nameLink.className = "hotel-name-link";
        nameLink.href = detailUrl;
        nameLink.textContent = heading.textContent;
        heading.replaceChildren(nameLink);

        const detailsLink = document.createElement("a");
        detailsLink.className = "hotel-details-link";
        detailsLink.href = detailUrl;
        detailsLink.textContent = "See rooms & amenities";
        button.replaceWith(detailsLink);
    });

    function applyHotelFilters() {
        const location = hotelFilters.elements.location.value.trim().toLowerCase();
        const continent = hotelFilters.elements.continent.value;
        const minRating = Number(hotelFilters.elements.rating.value);
        const maxPrice = Number(maxPriceInput.value);
        const sort = hotelFilters.elements.sort.value;

        const visibleHotels = hotelCards.filter(card => {
            const matchesLocation = card.dataset.location.toLowerCase().includes(location);
            const matchesContinent = !continent || card.dataset.continent === continent;
            const matchesRating = Number(card.dataset.rating) >= minRating;
            const matchesPrice = Number(card.dataset.price) <= maxPrice;
            return matchesLocation && matchesContinent && matchesRating && matchesPrice;
        });

        visibleHotels.sort((first, second) => {
            if (sort === "price-desc") return Number(second.dataset.price) - Number(first.dataset.price);
            if (sort === "rating-desc") return Number(second.dataset.rating) - Number(first.dataset.rating);
            return Number(first.dataset.price) - Number(second.dataset.price);
        });

        visibleHotels.forEach(card => hotelList.append(card));
        hotelCards.forEach(card => { card.hidden = !visibleHotels.includes(card); });
        hotelCount.textContent = `${visibleHotels.length} sample stay${visibleHotels.length === 1 ? "" : "s"}`;
        emptyHotels.hidden = visibleHotels.length > 0;
        priceOutput.textContent = formatPrice(maxPrice);
    }

    hotelFilters.addEventListener("input", applyHotelFilters);
    hotelFilters.addEventListener("change", applyHotelFilters);
    hotelFilters.addEventListener("submit", event => {
        event.preventDefault();
        applyHotelFilters();
    });
    hotelFilters.addEventListener("reset", () => window.setTimeout(applyHotelFilters, 0));
    applyHotelFilters();
}

const newsletterButton = document.querySelector(".newsletter-form button");
newsletterButton?.addEventListener("click", () => {
    const emailInput = document.querySelector('.newsletter-form input[type="email"]');
    if (!emailInput.value.trim() || !emailInput.validity.valid) {
        emailInput.focus();
        alert("Please enter a valid email address.");
        return;
    }
    alert("Thanks for subscribing! This prototype does not save email addresses.");
    emailInput.value = "";
});

const searchTerm = new URLSearchParams(window.location.search).get("search");
if (searchTerm && document.querySelector(".product-grid")) {
    const normalizedTerm = searchTerm.toLowerCase();
    let matches = 0;
    document.querySelectorAll(".product-card").forEach(card => {
        const isMatch = card.textContent.toLowerCase().includes(normalizedTerm);
        card.hidden = !isMatch;
        if (isMatch) matches += 1;
    });
    const heading = document.querySelector(".page-heading");
    const result = document.createElement("p");
    result.className = "search-result";
    result.textContent = matches ? `${matches} result${matches === 1 ? "" : "s"} for “${searchTerm}”` : `No trips found for “${searchTerm}”. Browse all options below.`;
    heading.append(result);
    if (!matches) document.querySelectorAll(".product-card").forEach(card => { card.hidden = false; });
}

const revealElements = document.querySelectorAll(
    ".section-title, .page-heading, .card, .feature, .package-card, .flight-result, .package-detail-hero, .package-detail-section, .newsletter, .story-layout, .value-grid article, .contact-intro, footer"
);

revealElements.forEach(element => element.classList.add("reveal"));

function revealInViewport() {
    revealElements.forEach(element => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.9 && bounds.bottom > 0) {
            element.classList.add("is-visible");
        }
    });
}

window.addEventListener("scroll", revealInViewport, { passive: true });
window.addEventListener("resize", revealInViewport);
window.addEventListener("load", revealInViewport, { once: true });
window.addEventListener("pageshow", revealInViewport);
window.setTimeout(revealInViewport, 120);
revealInViewport();

updateCart();
