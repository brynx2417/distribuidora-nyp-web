const MY_WHATSAPP_NUMBER = "51904951197";
const CART_STORAGE_KEY = "distribuidora_nyp_cart_v1";

let currentBrand = "cerdena";
let currentCategory = "todos";
let cart = [];

// CATEGORÍAS SEGÚN CADA MARCA
const brandCategories = {
  cerdena: [
    { id: "todos", name: "Todos" },
    { id: "moldes", name: "Moldes" },
    { id: "empaquetados", name: "Empaquetados" },
    { id: "queso", name: "Queso" }
  ],
  doffi: [
    { id: "todos", name: "Todos" },
    { id: "azul", name: "Azul" },
    { id: "rosado", name: "Rosado" },
    { id: "amarillo", name: "Amarillo" },
    { id: "lavanda", name: "Lavanda" }
  ],
  incamar: [
    { id: "todos", name: "Todos" },
    { id: "conservas", name: "Conservas de Pescado" }
  ],
  camporeal: [
    { id: "todos", name: "Todos" }
  ],
  acaville: [
    { id: "todos", name: "Todos" },
    { id: "aceites", name: "Aceites de Oliva" },
    { id: "vinagres", name: "Vinagres" }
  ]
};

// BASE DE DATOS DE PRODUCTOS
const products = [
  // --- CERDEÑA ---
  // Moldes
  { id: 1, brandKey: "cerdena", brand: "Cerdeña", name: "Tocino Bacon chico", category: "moldes", presentation: "Unidad", image: "IMG/baconchico.png" },
  { id: 2, brandKey: "cerdena", brand: "Cerdeña", name: "Tocino Bacon plancha", category: "moldes", presentation: "Unidad", image: "IMG/tocinoplancha.png" },
  { id: 3, brandKey: "cerdena", brand: "Cerdeña", name: "Lomo Ahumado", category: "moldes", presentation: "Unidad", image: "IMG/lomo.png" },
  { id: 4, brandKey: "cerdena", brand: "Cerdeña", name: "Jamon Ahumado", category: "moldes", presentation: "Unidad", image: "IMG/jamonahumado.png" },
  { id: 5, brandKey: "cerdena", brand: "Cerdeña", name: "Pais Natural 3.1kg", category: "moldes", presentation: "3.1 kg", image: "IMG/paisnatural.png" },
  { id: 6, brandKey: "cerdena", brand: "Cerdeña", name: "Pais clasico 2.80kg", category: "moldes", presentation: "2.80 kg", image: "IMG/paisclasico.png" },
  { id: 7, brandKey: "cerdena", brand: "Cerdeña", name: "Chicharron de prensa 3kg", category: "moldes", presentation: "3 kg", image: "IMG/chicharron3kg.png" },
  { id: 8, brandKey: "cerdena", brand: "Cerdeña", name: "Chicharron de prensa Delys 3kg", category: "moldes", presentation: "3 kg", image: "IMG/chicharrondelys.png" },
  { id: 9, brandKey: "cerdena", brand: "Cerdeña", name: "Chicharron de prensa Napolitana", category: "moldes", presentation: "Unidad", image: "IMG/chicharronnapo.png" },
  { id: 10, brandKey: "cerdena", brand: "Cerdeña", name: "Jamon pizza Cerdeña", category: "moldes", presentation: "Unidad", image: "IMG/pizzacerdeña.png" },
  { id: 11, brandKey: "cerdena", brand: "Cerdeña", name: "Jamon pizza Napolitana", category: "moldes", presentation: "Unidad", image: "IMG/pizzanapo.png" },
  { id: 12, brandKey: "cerdena", brand: "Cerdeña", name: "Jamin pizza Delys", category: "moldes", presentation: "Unidad", image: "IMG/pizzadelys.png" },
  { id: 47, brandKey: "cerdena", brand: "Cerdeña", name: "Mortadela 2kg", category: "moldes", presentation: "2 kg", image: "IMG/mortadela.png" },
  { id: 48, brandKey: "cerdena", brand: "Cerdeña", name: "Pastel 2kg", category: "moldes", presentation: "2 kg", image: "IMG/pastel.png" },
  { id: 49, brandKey: "cerdena", brand: "Cerdeña", name: "Jamonada extra especial 2kg", category: "moldes", presentation: "2 kg", image: "IMG/extra2kg.png" },
  { id: 50, brandKey: "cerdena", brand: "Cerdeña", name: "Jamonada de pollo 2kg", category: "moldes", presentation: "2 kg", image: "IMG/jamonada2kg.png" },
  { id: 51, brandKey: "cerdena", brand: "Cerdeña", name: "Salchichon cervecero 2kg", category: "moldes", presentation: "2 kg", image: "IMG/salchichon.png" },

  // Empaquetados
  { id: 52, brandKey: "cerdena", brand: "Cerdeña", name: "Tocino culinario 100g", category: "empaquetados", presentation: "100 g", image: "IMG/tocino-culinario-100g.jpg" },
  { id: 53, brandKey: "cerdena", brand: "Cerdeña", name: "Chorizo 90g", category: "empaquetados", presentation: "90 g", image: "IMG/chori.png" },
  { id: 54, brandKey: "cerdena", brand: "Cerdeña", name: "Hotdog de pollo 200g", category: "empaquetados", presentation: "200 g", image: "IMG/hotdog-pollo-200g.jpg" },
  { id: 55, brandKey: "cerdena", brand: "Cerdeña", name: "Hotdog de pollo 100g", category: "empaquetados", presentation: "100 g", image: "IMG/hotdog-pollo-100g.jpg" },
  { id: 56, brandKey: "cerdena", brand: "Cerdeña", name: "Cabanosi Cerdeña", category: "empaquetados", presentation: "Unidad", image: "IMG/cabanosi.png" },
  { id: 57, brandKey: "cerdena", brand: "Cerdeña", name: "Cabanosi Cerdeña produccion", category: "empaquetados", presentation: "Unidad", image: "IMG/cabanosi-cerdena-produccion.jpg" },
  { id: 58, brandKey: "cerdena", brand: "Cerdeña", name: "Cabanosi Delys", category: "empaquetados", presentation: "Unidad", image: "IMG/cabanosidelys.png" },
  { id: 59, brandKey: "cerdena", brand: "Cerdeña", name: "Cabanosi Napolitana produccion", category: "empaquetados", presentation: "Unidad", image: "IMG/cabanosi-napolitana-produccion.jpg" },
  { id: 67, brandKey: "cerdena", brand: "Cerdeña", name: "Jamonada de Pollo", category: "empaquetados", presentation: "Empaque", image: "IMG/jamonada.png" },
  { id: 68, brandKey: "cerdena", brand: "Cerdeña", name: "Chicharron de Prensa", category: "empaquetados", presentation: "Empaque", image: "IMG/chicharron-prensa-emp.jpg" },
  { id: 69, brandKey: "cerdena", brand: "Cerdeña", name: "Rendidora de Pollo", category: "empaquetados", presentation: "Empaque", image: "IMG/rendidora-pollo.jpg" },
  { id: 70, brandKey: "cerdena", brand: "Cerdeña", name: "Rendidora de Carne", category: "empaquetados", presentation: "Empaque", image: "IMG/rendidora-carne.jpg" },
  { id: 71, brandKey: "cerdena", brand: "Cerdeña", name: "Vienesa 1kg", category: "empaquetados", presentation: "1 kg", image: "IMG/vienesa-1kg.jpg" },
  { id: 72, brandKey: "cerdena", brand: "Cerdeña", name: "Hotdog Especial", category: "empaquetados", presentation: "Empaque", image: "IMG/vienesa.png" },

  // Queso
  { id: 73, brandKey: "cerdena", brand: "Cerdeña", name: "Queso Edam 2.5kg", category: "queso", presentation: "2.5 kg", image: "IMG/edam.png" },
  { id: 74, brandKey: "cerdena", brand: "Cerdeña", name: "Duopack 180g", category: "queso", presentation: "180 g", image: "IMG/duopack.png" },
  { id: 75, brandKey: "cerdena", brand: "Cerdeña", name: "Quesimax 9 tajadas", category: "queso", presentation: "9 Tajadas", image: "IMG/quesimax-9-tajadas.jpg" },
  { id: 76, brandKey: "cerdena", brand: "Cerdeña", name: "Quesimax 5 tajadas", category: "queso", presentation: "5 Tajadas", image: "IMG/quesimax-5-tajadas.jpg" },
  { id: 77, brandKey: "cerdena", brand: "Cerdeña", name: "Queso Cheddar", category: "queso", presentation: "Empaque", image: "IMG/queso-cheddar.jpg" },

  // --- DOFFI ---
  { id: 13, brandKey: "doffi", brand: "Doffi", name: "Detergente 1kg Azul", category: "azul", presentation: "Bolsa 1 kg", image: "IMG/doffi-1kg-azul.jpg" },
  { id: 14, brandKey: "doffi", brand: "Doffi", name: "Detergente 1kg Rosado", category: "rosado", presentation: "Bolsa 1 kg", image: "IMG/doffi-1kg-rosado.jpg" },
  { id: 15, brandKey: "doffi", brand: "Doffi", name: "Detergente 1kg Amarillo", category: "amarillo", presentation: "Bolsa 1 kg", image: "IMG/doffi-1kg-amarillo.jpg" },
  { id: 16, brandKey: "doffi", brand: "Doffi", name: "Detergente 1kg Lavanda", category: "lavanda", presentation: "Bolsa 1 kg", image: "IMG/doffi-1kg-lavanda.jpg" },
  { id: 17, brandKey: "doffi", brand: "Doffi", name: "Detergente 140g Azul", category: "azul", presentation: "Bolsa 140 g", image: "IMG/doffi-140g-azul.jpg" },
  { id: 18, brandKey: "doffi", brand: "Doffi", name: "Detergente 140g Amarillo", category: "amarillo", presentation: "Bolsa 140 g", image: "IMG/doffi-140g-amarillo.jpg" },
  { id: 19, brandKey: "doffi", brand: "Doffi", name: "Detergente 140g Rosado", category: "rosado", presentation: "Bolsa 140 g", image: "IMG/doffi-140g-rosado.jpg" },
  { id: 20, brandKey: "doffi", brand: "Doffi", name: "Detergente 140g Lavanda", category: "lavanda", presentation: "Bolsa 140 g", image: "IMG/doffi-140g-lavanda.jpg" },
  { id: 21, brandKey: "doffi", brand: "Doffi", name: "Detergente 15kg Rosado", category: "rosado", presentation: "Saco 15 kg", image: "IMG/rosado15kg.png" },
  { id: 22, brandKey: "doffi", brand: "Doffi", name: "Detergente 15kg Azul", category: "azul", presentation: "Saco 15 kg", image: "IMG/azul15kg.png" },
  { id: 23, brandKey: "doffi", brand: "Doffi", name: "Detergente 15kg Amarillo", category: "amarillo", presentation: "Saco 15 kg", image: "IMG/amarillo15kg.png" },
  { id: 24, brandKey: "doffi", brand: "Doffi", name: "Detergente 15kg Lavanda", category: "lavanda", presentation: "Saco 15 kg", image: "IMG/doffi-15kg-lavanda.jpg" },
  { id: 25, brandKey: "doffi", brand: "Doffi", name: "Detergente 500g Azul", category: "azul", presentation: "Bolsa 500 g", image: "IMG/doffi-500g-azul.jpg" },
  { id: 26, brandKey: "doffi", brand: "Doffi", name: "Detergente 500g Rosado", category: "rosado", presentation: "Bolsa 500 g", image: "IMG/doffi-500g-rosado.jpg" },
  { id: 27, brandKey: "doffi", brand: "Doffi", name: "Detergente 500g Amarillo", category: "amarillo", presentation: "Bolsa 500 g", image: "IMG/doffi-500g-amarillo.jpg" },
  { id: 28, brandKey: "doffi", brand: "Doffi", name: "Detergente 500g Lavanda", category: "lavanda", presentation: "Bolsa 500 g", image: "IMG/doffi-500g-lavanda.jpg" },
  { id: 29, brandKey: "doffi", brand: "Doffi", name: "Detergente 350g Rosado", category: "rosado", presentation: "Bolsa 350 g", image: "IMG/doffi-350g-rosado.jpg" },
  { id: 30, brandKey: "doffi", brand: "Doffi", name: "Detergente 350g Azul", category: "azul", presentation: "Bolsa 350 g", image: "IMG/doffi-350g-azul.jpg" },
  { id: 31, brandKey: "doffi", brand: "Doffi", name: "Detergente 350g Amarillo", category: "amarillo", presentation: "Bolsa 350 g", image: "IMG/doffi-350g-amarillo.jpg" },
  { id: 32, brandKey: "doffi", brand: "Doffi", name: "Detergente 350g Lavanda", category: "lavanda", presentation: "Bolsa 350 g", image: "IMG/doffi-350g-lavanda.jpg" },

  // --- INCAMAR ---
  { id: 33, brandKey: "incamar", brand: "Incamar", name: "Filete de Atún", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-filete-atun.jpg" },
  { id: 34, brandKey: "incamar", brand: "Incamar", name: "Trozos de Atún", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-trozos-atun.jpg" },
  { id: 35, brandKey: "incamar", brand: "Incamar", name: "Trocitos de Atún", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-trocitos-atun.jpg" },
  { id: 36, brandKey: "incamar", brand: "Incamar", name: "Lomito de Bonito", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-lomito-bonito.jpg" },
  { id: 37, brandKey: "incamar", brand: "Incamar", name: "Trocitos de Caballa", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-trocitos-caballa.jpg" },
  { id: 38, brandKey: "incamar", brand: "Incamar", name: "Grated de Atún", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-grated-atun.jpg" },
  { id: 39, brandKey: "incamar", brand: "Incamar", name: "Grated de Bonito", category: "conservas", presentation: "Lata 170 gr", image: "IMG/incamar-grated-bonito.jpg" },

  // --- CAMPO REAL ---
  { id: 60, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Maní", category: "snack", presentation: "Tira x 8 und", image: "IMG/camporeal-tira-mani.jpg" },
  { id: 61, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Pecanas", category: "snack", presentation: "Tira x 8 und", image: "IMG/camporeal-tira-pecanas.jpg" },
  { id: 62, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Almendras", category: "snack", presentation: "Tira x 8 und", image: "IMG/camporeal-tira-almendras.jpg" },
  { id: 63, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Maní Dulce", category: "snack", presentation: "Tira x 8 und", image: "IMG/camporeal-tira-mani-dulce.jpg" },
  { id: 64, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Habas", category: "snack", presentation: "Tira x 8 und", image: "IMG/camporeal-tira-habas.jpg" },
  { id: 65, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Gomitas", category: "snack", presentation: "Tira x 8 und", image: "IMG/camporeal-tira-gomitas.jpg" },
  { id: 66, brandKey: "camporeal", brand: "Campo Real", name: "Tira de Mix Frutos Secos", category: "snack", presentation: "Tira x 6 und", image: "IMG/camporeal-tira-mix-frutos-secos.jpg" },

  // --- ACAVILLE ---
  { id: 41, brandKey: "acaville", brand: "Acaville", name: "Aceite de Oliva Extra Virgen 200ml", category: "aceites", presentation: "Botella 200 ml", image: "IMG/aceite-oliva-200ml.jpg" },
  { id: 42, brandKey: "acaville", brand: "Acaville", name: "Aceite de Oliva Oleum", category: "aceites", presentation: "Botella", image: "IMG/aceite-oleum.jpg" },
  { id: 43, brandKey: "acaville", brand: "Acaville", name: "Aceite de Oliva Extra Virgen 500ml", category: "aceites", presentation: "Botella 500 ml", image: "IMG/aceite-oliva-500ml.jpg" },
  { id: 44, brandKey: "acaville", brand: "Acaville", name: "Aceite de Oliva Extra Virgen 1L", category: "aceites", presentation: "Botella 1 Litro", image: "IMG/aceite-oliva-1l.jpg" },
  { id: 45, brandKey: "acaville", brand: "Acaville", name: "Vinagre de Manzana (Vidrio)", category: "vinagres", presentation: "Botella Vidrio 500 ml", image: "IMG/vinagre-manzana-vidrio.jpg" },
  { id: 46, brandKey: "acaville", brand: "Acaville", name: "Vinagre de Manzana (Plástico)", category: "vinagres", presentation: "Botella Plástico 500 ml", image: "IMG/vinagre-manzana-plastico.jpg" }
];

// =========================================================
// PERSISTENCIA CON LOCALSTORAGE (JS)
// =========================================================
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        cart = parsed;
      }
    }
  } catch (err) {
    cart = [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    // Si localStorage no está disponible, se mantiene en memoria sin romper la app
  }
}

// SIDEBAR TOGGLE
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");

document.getElementById("toggle-sidebar").addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("active");
});

document.getElementById("close-sidebar").addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
}

// CAMBIO DE MARCA
document.querySelectorAll(".brand-item").forEach(item => {
  item.addEventListener("click", (e) => {
    document.querySelectorAll(".brand-item").forEach(i => i.classList.remove("active"));
    const selectedItem = e.currentTarget;
    selectedItem.classList.add("active");

    currentBrand = selectedItem.dataset.brand;
    currentCategory = "todos";

    // Limpiar búsqueda al cambiar de marca para evitar confusiones
    const searchEl = document.getElementById("search-input");
    if (searchEl) searchEl.value = "";

    // Actualizar CSS Tema
    document.body.className = `theme-${currentBrand}`;
    document.getElementById("header-brand-title").textContent = currentBrand.toUpperCase();

    renderCategories();
    renderProducts();
    closeSidebar();
  });
});

// RENDERIZAR CATEGORÍAS
const categoriesMenu = document.getElementById("categories-menu");

function renderCategories() {
  categoriesMenu.innerHTML = "";
  const cats = brandCategories[currentBrand] || [];

  cats.forEach(c => {
    const btn = document.createElement("button");
    btn.className = `cat-btn ${c.id === currentCategory ? "active" : ""}`;
    btn.textContent = c.name;
    btn.onclick = () => {
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = c.id;
      applyFilters();
    };
    categoriesMenu.appendChild(btn);
  });
}

// FILTRADO COMBINADO (MARCA + CATEGORÍA + BUSCADOR)
function applyFilters() {
  const searchEl = document.getElementById("search-input");
  const term = searchEl ? searchEl.value.trim().toLowerCase() : "";

  const filtered = products.filter(p => {
    const matchBrand = p.brandKey === currentBrand;
    const matchCategory = currentCategory === "todos" || p.category === currentCategory;
    const matchSearch = !term || p.name.toLowerCase().includes(term) || p.presentation.toLowerCase().includes(term);
    return matchBrand && matchCategory && matchSearch;
  });

  renderProducts(filtered);
}

// RENDERIZAR PRODUCTOS
const catalogContainer = document.getElementById("catalog");

function renderProducts(filteredList = null) {
  catalogContainer.innerHTML = "";

  let list = filteredList;
  if (!list) {
    list = products.filter(p => p.brandKey === currentBrand);
    if (currentCategory !== "todos") {
      list = list.filter(p => p.category === currentCategory);
    }
  }

  if (list.length === 0) {
    catalogContainer.innerHTML = "<p style='grid-column: 1/-1; text-align:center; padding: 20px;'>No hay productos disponibles en esta sección.</p>";
    return;
  }

  list.forEach(prod => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <img src="${prod.image}" alt="${prod.name}" class="product-img">
        <span class="badge-brand">${prod.brand}</span>
        <h3 class="product-title">${prod.name}</h3>
        <p class="product-presentation">${prod.presentation}</p>
      </div>
      <div>
        <div class="quantity-control">
          <button type="button" class="qty-btn" onclick="changeQty(${prod.id}, -1)">-</button>
          <input type="text" class="qty-input" id="qty-${prod.id}" value="1" readonly>
          <button type="button" class="qty-btn" onclick="changeQty(${prod.id}, 1)">+</button>
        </div>
        <button type="button" class="add-btn" onclick="addToCart(${prod.id})">Agregar</button>
      </div>
    `;
    catalogContainer.appendChild(card);
  });
}

// BUSCADOR
document.getElementById("search-input").addEventListener("input", () => {
  applyFilters();
});

// CARRITO Y CANTIDADES
function changeQty(id, delta) {
  const input = document.getElementById(`qty-${id}`);
  let val = parseInt(input.value, 10) + delta;
  if (isNaN(val) || val < 1) val = 1;
  input.value = val;
}

function addToCart(id) {
  const qtyInput = document.getElementById(`qty-${id}`);
  const quantity = parseInt(qtyInput.value, 10) || 1;
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.id === id);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  qtyInput.value = 1;
  saveCartToStorage();
  updateCartUI();

  // Interacción jQuery: Notificación flotante y animación en el carrito
  $("#toast-notification")
    .text(`✔ Agregaste: ${product.name} (x${quantity})`)
    .stop(true, true)
    .fadeIn(250)
    .delay(1800)
    .fadeOut(400);

  $("#cart-count").stop(true, true).fadeOut(100).fadeIn(100);
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
  const cartItemsContainer = document.getElementById("cart-items");

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Tu carrito está vacío</p>`;
    return;
  }

  cartItemsContainer.innerHTML = "";
  cart.forEach((item, index) => {
    cartItemsContainer.innerHTML += `
      <div class="cart-row" data-index="${index}" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <div><strong>[${item.brand}] ${item.name}</strong> x${item.quantity}</div>
        <button type="button" class="remove-cart-item" data-index="${index}" style="color:red; border:none; background:none; cursor:pointer;">X</button>
      </div>
    `;
  });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
}

// MODAL Y WHATSAPP
const cartModal = document.getElementById("cart-modal");
document.getElementById("cart-btn").addEventListener("click", () => {
  cartModal.classList.add("open");
  $("#cart-modal .modal-content").stop(true, true).hide().slideDown(220);
});

document.getElementById("close-cart").addEventListener("click", () => {
  cartModal.classList.remove("open");
});

document.getElementById("send-whatsapp-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    $("#toast-notification")
      .text("⚠ Agrega productos primero.")
      .stop(true, true)
      .fadeIn(200)
      .delay(1600)
      .fadeOut(350);
    return;
  }

  const $nameInput = $("#client-name");
  const name = $nameInput.val().trim();
  if (!name) {
    $nameInput.css("border-color", "#d32f2f").focus();
    $("#toast-notification")
      .text("⚠ Ingresa tu nombre completo.")
      .stop(true, true)
      .fadeIn(200)
      .delay(1600)
      .fadeOut(350);
    return;
  }
  $nameInput.css("border-color", "#ccc");

  const address = $("#client-address").val().trim();

  let msg = `🛒 *NUEVO PEDIDO - DISTRIBUIDORA NyP*\n👤 *Cliente:* ${name}\n`;
  if (address) {
    msg += `📍 *Dirección:* ${address}\n`;
  }
  msg += `------------------------\n`;

  cart.forEach((item, i) => {
    msg += `${i + 1}. *[${item.brand}] ${item.name}* x${item.quantity} (${item.presentation})\n`;
  });

  window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

// INICIALIZACIÓN
loadCartFromStorage();
renderCategories();
renderProducts();
updateCartUI();

// =========================================================
// INTERACCIONES Y EFECTO PARALLAX CON JQUERY
// =========================================================
$(document).ready(function() {

  // Delegación de eventos jQuery para eliminar ítems del carrito con animación
  $("#cart-items").on("click", ".remove-cart-item", function() {
    const idx = parseInt($(this).attr("data-index"), 10);
    const $row = $(this).closest(".cart-row");
    $row.slideUp(180, function() {
      if (!isNaN(idx)) {
        removeFromCart(idx);
      }
    });
  });

 
  $("#client-name").on("input", function() {
    $(this).css("border-color", "#ccc");
  });

  // 1. Entrada lenta del texto y aparición escalonada de las 3 imágenes
  $(".hero-text-box").fadeIn(2000);
  $(".hero-image-box").show();
  $(".hero-float-img").hide();
  $(".img-top").delay(300).fadeIn(2000);
  $(".img-right").delay(700).fadeIn(2000);
  $(".img-bottom").delay(1100).fadeIn(2000);

  // 2. Efecto Parallax Vertical al hacer Scroll
  $(window).on("scroll", function() {
    let scrollTop = $(this).scrollTop();
    let heroHeight = $("#hero-section").outerHeight();

    if (scrollTop <= heroHeight) {
      $("#parallax-bg").css("transform", "translateY(" + (scrollTop * 0.45) + "px)");
      $(".hero-content").css("opacity", 1 - (scrollTop / (heroHeight * 0.9)));
    }
  });

// 3. Efecto Parallax 3D independiente para cada imagen al mover el mouse (solo escritorio/tablet)
  $("#hero-section").on("mousemove", function(e) {
    if (window.innerWidth <= 768) return;

    let width = $(this).width();
    let height = $(this).height();

    let moveX = (e.pageX - width / 2) / 45;
    let moveY = (e.pageY - height / 2) / 45;

    $(".hero-text-box").css("transform", `translate(${moveX}px, ${moveY}px)`);
    $(".img-top").css("transform", `translate(${-moveX * 1.1}px, ${-moveY * 1.1}px)`);
    $(".img-right").css("transform", `translate(${-moveX * 1.6}px, ${-moveY * 1.6}px)`);
    $(".img-bottom").css("transform", `translate(${-moveX * 0.9}px, ${-moveY * 0.9}px)`);
  });

  // 4. Botón "Explorar Catálogo" con desplazamiento suave
  $("#btn-explorar").on("click", function() {
    $("html, body").animate({
      scrollTop: $("#inicio-catalogo").offset().top
    }, 1000);
  });

});