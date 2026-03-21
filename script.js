const MENU_SECTIONS = document.getElementById("menu-sections");
const MENU_STATUS = document.getElementById("menu-status");
const DELIVERY_CARD = document.getElementById("delivery-card");
const CONTACT_CARD = document.getElementById("contact-card");

/*
  IMPORTANT:
  Later, replace this with your Google Apps Script URL.
  For now, the site will use demo data so it looks real immediately.
*/
const SHEET_API_URL = "AKfycbwEKlRcpyAQTm-LN3itlK00KHHBrDxM9I7kJ-BTerlurQLNatu7ezYyz_NAnsNLGxAxXw";

const demoData = {
  site: {
    delivery_info:
      "Daily delivery hours and service area can be updated from Google Sheets later.\n\nAdd fees, minimums, and timing here.",
    contact_info:
      "Put your order method here later.\n\nExample:\nText: (555) 555-5555\nTelegram: @yourhandle\nHours: 12 PM - 10 PM"
  },
  products: [
    {
      category: "Flower",
      name: "Sample Flower",
      description: "Clean example item so the site does not look empty while you set up the sheet.",
      price: "$25 - 3.5g\n$40 - 7g\n$70 - 14g\n$130 - 28g",
      meta: "Indoor • Example"
    },
    {
      category: "Carts",
      name: "Sample Cart",
      description: "Example cart listing. Replace later through Google Sheets only.",
      price: "$25 each\n2 for $45",
      meta: "1g • Example"
    },
    {
      category: "Edibles",
      name: "Sample Edible",
      description: "Example edible listing to show how categories group automatically.",
      price: "$15 each\n2 for $25",
      meta: "Fast-acting • Example"
    },
    {
      category: "Disposables",
      name: "Sample Disposable",
      description: "Example disposable with multi-line pricing supported.",
      price: "$30 each\n2 for $55",
      meta: "Rechargeable • Example"
    }
  ]
};

function groupProductsByCategory(products) {
  const grouped = {};

  products.forEach((item) => {
    const category = (item.category || "Other").trim();

    if (!grouped[category]) {
      grouped[category] = [];
    }

    grouped[category].push(item);
  });

  return grouped;
}

function renderSiteInfo(site) {
  DELIVERY_CARD.innerHTML = `
    <h3>Delivery Details</h3>
    <p>${site.delivery_info || "No delivery info added yet."}</p>
  `;

  CONTACT_CARD.innerHTML = `
    <h3>How To Order</h3>
    <p>${site.contact_info || "No contact info added yet."}</p>
  `;
}

function renderProducts(products) {
  MENU_SECTIONS.innerHTML = "";

  if (!products || !products.length) {
    MENU_STATUS.textContent = "No products added yet.";
    return;
  }

  MENU_STATUS.classList.add("hidden");

  const grouped = groupProductsByCategory(products);

  Object.keys(grouped).forEach((category) => {
    const block = document.createElement("div");
    block.className = "category-block";

    const title = document.createElement("h3");
    title.className = "category-title";
    title.textContent = category;
    block.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "products-grid";

    grouped[category].forEach((item) => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <div class="product-top">
          <h4 class="product-name">${item.name || ""}</h4>
          <div class="product-price">${item.price || ""}</div>
        </div>
        <p class="product-desc">${item.description || ""}</p>
        ${item.meta ? `<div class="product-meta">${item.meta}</div>` : ""}
      `;

      grid.appendChild(card);
    });

    block.appendChild(grid);
    MENU_SECTIONS.appendChild(block);
  });
}

async function loadMenu() {
  if (!SHEET_API_URL) {
    renderSiteInfo(demoData.site);
    renderProducts(demoData.products);
    MENU_STATUS.textContent = "Demo menu loaded. Google Sheets will be connected next.";
    return;
  }

  try {
    const response = await fetch(SHEET_API_URL);
    const data = await response.json();

    renderSiteInfo(data.site || {});
    renderProducts(data.products || []);
  } catch (error) {
    console.error(error);
    renderSiteInfo(demoData.site);
    renderProducts(demoData.products);
    MENU_STATUS.textContent = "Could not load Google Sheet. Showing demo menu for now.";
  }
}

loadMenu();