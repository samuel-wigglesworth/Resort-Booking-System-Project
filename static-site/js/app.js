/**
 * Maple Leaf Resort — Application Logic
 * Full CRUD, DataTables, Chart.js, Rupees Currency, and Interactive UI
 */

// ── Database State ──
const DB = {
  rooms: [
    {
      id: 1,
      number: "101",
      name: "Deluxe Garden View",
      type: "single",
      floor: 1,
      price: 6200,
      capacity: 1,
      beds: "1 Queen Bed",
      features: ["Air Conditioning", "Free High-Speed WiFi", "Garden Patio", "Espresso Machine", "Rain Shower"],
      description: "Nestled amidst lush tropical flora, this room offers serene garden vistas with a private patio and plush queen bedding.",
      available: true,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      number: "102",
      name: "Heritage Double",
      type: "double",
      floor: 1,
      price: 8900,
      capacity: 2,
      beds: "1 King Bed",
      features: ["Air Conditioning", "Balcony", "Smart TV", "Mini Bar", "Marble Bathroom"],
      description: "Infused with coastal colonial charm, featuring teakwood furnishings, a private sit-out, and premium organic toiletries.",
      available: true,
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      number: "201",
      name: "Ocean Panorama Double",
      type: "double",
      floor: 2,
      price: 11500,
      capacity: 2,
      beds: "1 King Bed",
      features: ["Oceanfront Balcony", "Jacuzzi Tub", "Smart TV", "Sunset View", "Complimentary Breakfast"],
      description: "Uninterrupted Arabian Sea panoramas with a private sun lounger balcony and handcrafted stone jacuzzi.",
      available: true,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 4,
      number: "202",
      name: "Palms Twin Retreat",
      type: "twin",
      floor: 2,
      price: 9400,
      capacity: 2,
      beds: "2 Single Beds",
      features: ["Pool View", "High-Speed WiFi", "Workstation", "Tea & Coffee Bar", "Walk-in Closet"],
      description: "Spacious dual twin layout looking out over our azure swimming lagoon. Ideal for colleagues or travelling companions.",
      available: true,
      image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 5,
      number: "301",
      name: "Royal Horizon Suite",
      type: "suite",
      floor: 3,
      price: 18500,
      capacity: 3,
      beds: "1 King + Daybed",
      features: ["Living Lounge", "Private Plunge Pool", "Butler Service", "Cocktail Bar", "Walk-in Wardrobe"],
      description: "A decadent third-floor sanctuary with a private plunge pool on the deck and dedicated butler service 24 hours a day.",
      available: true,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 6,
      number: "302",
      name: "Presidential Villa Suite",
      type: "suite",
      floor: 3,
      price: 26000,
      capacity: 4,
      beds: "2 King Beds",
      features: ["Panoramic Terrace", "Private Chef on Demand", "Steam Bath", "Wine Cellarette", "Airport Chauffeur"],
      description: "Our signature flagship suite offering breathtaking 270-degree coastal horizons, private dining alcove, and bespoke luxury amenities.",
      available: true,
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 7,
      number: "401",
      name: "Tropical Family Sanctuary",
      type: "family",
      floor: 4,
      price: 15800,
      capacity: 4,
      beds: "1 King + 2 Singles",
      features: ["Interconnecting Rooms", "Kids Play Corner", "Kitchenette", "Games Console", "Beach Gear Included"],
      description: "Designed for families, featuring interconnected sleeping wings, custom bunk setup for children, and kitchenette.",
      available: true,
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 8,
      number: "402",
      name: "Serene Accessible Haven",
      type: "single",
      floor: 1,
      price: 7200,
      capacity: 2,
      beds: "1 Queen Bed",
      features: ["Wheelchair Accessible", "Roll-in Shower", "Wide Doors", "Emergency Assist Pulls", "Ground Level"],
      description: "A barrier-free, ergonomically crafted room ensuring total peace of mind and complete comfort for guests with mobility needs.",
      available: false,
      image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&auto=format&fit=crop&q=80"
    }
  ],

  guests: [
    { id: 1, firstName: "Aarav", lastName: "Sharma", email: "aarav.sharma@example.in", phone: "+91 98201 12345", idType: "Aadhaar Card", idNumber: "4589 1234 9876", address: "Bandra West, Mumbai, MH", dob: "1988-05-14" },
    { id: 2, firstName: "Sunita", lastName: "Patel", email: "sunita.p@example.com", phone: "+91 97123 54321", idType: "Passport", idNumber: "Z9812456", address: "Satellite, Ahmedabad, GJ", dob: "1992-11-20" },
    { id: 3, firstName: "Rajesh", lastName: "Iyer", email: "rajesh.iyer@techcorp.in", phone: "+91 94440 88990", idType: "PAN Card", idNumber: "ABCPI9988K", address: "Indiranagar, Bengaluru, KA", dob: "1984-03-08" },
    { id: 4, firstName: "Meera", lastName: "Deshmukh", email: "meera.d@outlook.com", phone: "+91 98900 11223", idType: "Aadhaar Card", idNumber: "7821 5566 3344", address: "Kothrud, Pune, MH", dob: "1996-08-25" },
    { id: 5, firstName: "Vikram", lastName: "Malhotra", email: "vikram.m@luxurytravel.in", phone: "+91 98110 33445", idType: "Passport", idNumber: "N4433221", address: "Vasant Vihar, New Delhi, DL", dob: "1980-12-02" }
  ],

  bookings: [
    { id: 1001, guestId: 1, roomId: 1, checkIn: "2026-11-01", checkOut: "2026-11-05", nights: 4, adults: 1, children: 0, status: "confirmed", specialReq: "Quiet room requested, near garden path.", createdAt: "2026-10-15" },
    { id: 1002, guestId: 2, roomId: 5, checkIn: "2026-11-10", checkOut: "2026-11-14", nights: 4, adults: 2, children: 0, status: "checked-in", specialReq: "Honeymoon setup with flower decor.", createdAt: "2026-10-20" },
    { id: 1003, guestId: 3, roomId: 3, checkIn: "2026-11-20", checkOut: "2026-11-23", nights: 3, adults: 2, children: 0, status: "confirmed", specialReq: "Late check-in at 8 PM.", createdAt: "2026-10-25" },
    { id: 1004, guestId: 4, roomId: 2, checkIn: "2026-11-28", checkOut: "2026-12-01", nights: 3, adults: 2, children: 1, status: "pending", specialReq: "High floor requested.", createdAt: "2026-11-01" },
    { id: 1005, guestId: 5, roomId: 6, checkIn: "2026-12-05", checkOut: "2026-12-09", nights: 4, adults: 2, children: 0, status: "confirmed", specialReq: "Airport pickup required.", createdAt: "2026-11-05" },
    { id: 1006, guestId: 1, roomId: 7, checkIn: "2026-12-15", checkOut: "2026-12-18", nights: 3, adults: 3, children: 1, status: "pending", specialReq: "Vegetarian breakfast options.", createdAt: "2026-11-10" }
  ],

  payments: [
    { id: 2001, bookingId: 1001, amount: 24800, method: "UPI", status: "paid", paidAt: "2026-10-15", ref: "UPI-IND-88491A" },
    { id: 2002, bookingId: 1002, amount: 74000, method: "Card", status: "paid", paidAt: "2026-10-20", ref: "TXN-CRD-77291B" },
    { id: 2003, bookingId: 1003, amount: 34500, method: "Net Banking", status: "paid", paidAt: "2026-10-25", ref: "NB-HDFC-99382C" },
    { id: 2004, bookingId: 1004, amount: 26700, method: "UPI", status: "unpaid", paidAt: "", ref: "" },
    { id: 2005, bookingId: 1005, amount: 104000, method: "Card", status: "paid", paidAt: "2026-11-05", ref: "TXN-AMEX-66120D" },
    { id: 2006, bookingId: 1006, amount: 47400, method: "Cash", status: "partial", paidAt: "2026-11-10", ref: "CSH-RCP-10293E" }
  ],

  users: [
    { id: 1, username: "admin", email: "admin@mapleleafresort.in", password: "admin123", role: "staff", name: "General Manager Vikram" },
    { id: 2, username: "staff1", email: "priya@mapleleafresort.in", password: "staff123", role: "staff", name: "Front Desk Priya" },
    { id: 3, username: "aarav", email: "aarav.sharma@example.in", password: "guest123", role: "customer", name: "Aarav Sharma", guestId: 1, createdAt: "2026-10-15" }
  ]
};

const STORAGE_KEY = "mlr_resort_db_v1";
const SESSION_KEY = "mlr_resort_session_v1";

function saveDB() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      rooms: DB.rooms,
      guests: DB.guests,
      bookings: DB.bookings,
      payments: DB.payments,
      users: DB.users
    }));
  } catch (err) {
    console.warn("Could not persist DB to localStorage:", err);
  }
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.rooms)) DB.rooms = parsed.rooms;
    if (Array.isArray(parsed.guests)) DB.guests = parsed.guests;
    if (Array.isArray(parsed.bookings)) DB.bookings = parsed.bookings;
    if (Array.isArray(parsed.payments)) DB.payments = parsed.payments;
    if (Array.isArray(parsed.users)) DB.users = parsed.users;
  } catch (err) {
    console.warn("Could not load DB from localStorage:", err);
  }
}

function saveSession() {
  try {
    if (APP.user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ username: APP.user.username, role: APP.user.role }));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch (err) {
    console.warn("Could not persist session:", err);
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return;
    const sess = JSON.parse(raw);
    const found = DB.users.find(u => u.username === sess.username && u.role === sess.role);
    if (found) APP.user = found;
  } catch (err) {
    console.warn("Could not load session:", err);
  }
}

// ── App Session State ──
const APP = {
  user: null,
  currentPage: "home",
  pendingRedirect: null,
  selectedRoom: null,
  bookingDraft: null,
  guestDraft: null,
  editGuestId: null,
  editingBookingId: null,
  modifyingBookingId: null,
  editingRoomId: null,
  pendingDeleteAction: null
};

// ── Chart Instances ──
const charts = {
  dashRevenue: null,
  dashStatus: null,
  reportRevenue: null,
  reportStatus: null,
  reportRooms: null,
  reportSeasonal: null
};

// ── DataTable Instances ──
let dtBookings = null;
let dtGuests = null;
let dtPayments = null;
let dtManageRooms = null;
let dtRoomsList = null;

// ── Navigation & Pages ──
const STAFF_PAGES = ["dashboard", "manage-bookings", "manage-guests", "manage-payments", "manage-rooms", "reports"];

function navigate(page, params = {}) {
  if (STAFF_PAGES.includes(page) && (!APP.user || APP.user.role !== "staff")) {
    showLoginPage();
    return;
  }

  APP.currentPage = page;
  Object.assign(APP, params);

  // Toggle Shell vs Login
  const loginPage = document.getElementById("page-login");
  const shell = document.getElementById("shell");
  if (page === "login") {
    loginPage.classList.add("active");
    shell.style.display = "none";
    return;
  } else {
    loginPage.classList.remove("active");
    shell.style.display = "flex";
  }

  // Sidebar visibility
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    if (STAFF_PAGES.includes(page)) {
      sidebar.classList.remove("d-none");
    } else {
      sidebar.classList.add("d-none");
    }
  }

  // Hide all pages, activate target
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const target = document.getElementById("page-" + page);
  if (target) target.classList.add("active");

  // Highlight active links
  document.querySelectorAll(".sidebar-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    link.classList.toggle("active", link.id === `nav-${page}-link`);
  });

  // Page Specific Renderers
  const renderers = {
    home: renderHome,
    rooms: renderRooms,
    booking: renderBooking,
    "guest-details": renderGuestDetails,
    payment: renderPayment,
    confirmation: renderConfirmation,
    "my-bookings": renderMyBookings,
    dashboard: renderDashboard,
    "manage-bookings": renderManageBookings,
    "manage-guests": renderManageGuests,
    "manage-payments": renderManagePayments,
    "manage-rooms": renderManageRooms,
    reports: renderReports
  };

  if (renderers[page]) {
    renderers[page]();
  }

  const content = document.getElementById("content");
  if (content) content.scrollTop = 0;
}

function switchAuthTab(tab) {
  clearAlert("login-alert");
  const signinForm = document.getElementById("signin-form");
  const registerForm = document.getElementById("register-form");
  const signinBtn = document.getElementById("tab-signin-btn");
  const registerBtn = document.getElementById("tab-register-btn");
  if (!signinForm || !registerForm) return;

  if (tab === "register") {
    signinForm.style.display = "none";
    registerForm.style.display = "block";
    signinBtn.classList.remove("active");
    registerBtn.classList.add("active");
  } else {
    signinForm.style.display = "block";
    registerForm.style.display = "none";
    signinBtn.classList.add("active");
    registerBtn.classList.remove("active");
  }
}

function showLoginPage(defaultTab = "signin", redirectPage = null) {
  APP.pendingRedirect = redirectPage;
  document.getElementById("shell").style.display = "none";
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-login").classList.add("active");
  switchAuthTab(defaultTab);
}

function guestBrowse() {
  APP.user = null;
  APP.pendingRedirect = null;
  saveSession();
  updateTopNav();
  navigate("home");
}

function submitLogin(e) {
  e.preventDefault();
  const identifier = document.getElementById("login-username").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const role = document.getElementById("login-role").value;

  const found = DB.users.find(u =>
    u.role === role &&
    u.password === password &&
    (u.username.toLowerCase() === identifier || (u.email && u.email.toLowerCase() === identifier))
  );

  if (!found) {
    showAlert("login-alert", `Invalid ${role} credentials. Please check your username/email and password.`, "danger");
    return;
  }

  APP.user = found;
  saveSession();
  updateTopNav();

  const target = APP.pendingRedirect;
  APP.pendingRedirect = null;
  if (found.role === "staff") {
    navigate("dashboard");
  } else {
    navigate(target || "my-bookings");
  }
}

function submitRegister(e) {
  e.preventDefault();
  const firstName = document.getElementById("reg-firstname").value.trim();
  const lastName = document.getElementById("reg-lastname").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const username = document.getElementById("reg-username").value.trim();
  const password = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;

  if (!firstName || !lastName || !email || !phone || !username || !password) {
    showAlert("login-alert", "Please fill in all required registration fields.", "danger");
    return;
  }
  if (password.length < 6) {
    showAlert("login-alert", "Password must be at least 6 characters long.", "danger");
    return;
  }
  if (password !== confirm) {
    showAlert("login-alert", "Passwords do not match.", "danger");
    return;
  }
  if (DB.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    showAlert("login-alert", "That username is already taken. Please choose another.", "danger");
    return;
  }
  if (DB.users.some(u => u.email && u.email.toLowerCase() === email.toLowerCase())) {
    showAlert("login-alert", "An account with this email already exists. Please sign in instead.", "danger");
    return;
  }

  // Link to existing guest record if email matches, otherwise create new guest
  let guest = DB.guests.find(g => g.email.toLowerCase() === email.toLowerCase());
  if (guest) {
    Object.assign(guest, { firstName, lastName, phone });
  } else {
    const newGuestId = DB.guests.length > 0 ? Math.max(...DB.guests.map(g => g.id)) + 1 : 1;
    guest = {
      id: newGuestId,
      firstName,
      lastName,
      email,
      phone,
      idType: "Aadhaar Card",
      idNumber: "",
      address: "",
      dob: ""
    };
    DB.guests.push(guest);
  }

  const newUserId = DB.users.length > 0 ? Math.max(...DB.users.map(u => u.id || 0)) + 1 : 1;
  const newUser = {
    id: newUserId,
    username,
    email,
    password,
    role: "customer",
    name: `${firstName} ${lastName}`,
    guestId: guest.id,
    createdAt: todayISO()
  };
  DB.users.push(newUser);
  saveDB();

  APP.user = newUser;
  saveSession();
  updateTopNav();
  document.getElementById("register-form").reset();

  const target = APP.pendingRedirect;
  APP.pendingRedirect = null;
  navigate(target || "my-bookings");
}

function openMyBookings() {
  if (!APP.user) {
    showLoginPage("signin", "my-bookings");
    return;
  }
  if (APP.user.role === "staff") {
    navigate("manage-bookings");
    return;
  }
  navigate("my-bookings");
}

function logout() {
  APP.user = null;
  APP.pendingRedirect = null;
  APP.selectedRoom = null;
  APP.bookingDraft = null;
  APP.guestDraft = null;
  saveSession();
  updateTopNav();
  navigate("home");
}

function updateTopNav() {
  const loggedIn = !!APP.user;
  const isStaff = loggedIn && APP.user.role === "staff";

  const myBookingsItem = document.getElementById("nav-my-bookings-item");
  const staffItem = document.getElementById("nav-staff-item");
  const loginItem = document.getElementById("nav-login-item");
  const logoutItem = document.getElementById("nav-logout-item");
  const usernameSpan = document.getElementById("nav-username");

  if (myBookingsItem) myBookingsItem.style.display = isStaff ? "none" : "block";
  if (staffItem) staffItem.style.display = isStaff ? "block" : "none";
  if (loginItem) loginItem.style.display = loggedIn ? "none" : "block";
  if (logoutItem) logoutItem.style.display = loggedIn ? "block" : "none";
  if (usernameSpan && loggedIn) usernameSpan.textContent = APP.user.name;
}

// ── Utility Formatting Functions ──
function formatRupees(amount) {
  if (isNaN(amount)) return "₹0";
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function nightsBetween(d1, d2) {
  const diff = new Date(d2) - new Date(d1);
  return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
}

function fmtDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
}

function showAlert(containerId, message, type = "info") {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      <i class="fa-solid fa-${type === 'danger' ? 'triangle-exclamation' : type === 'success' ? 'circle-check' : 'circle-info'} me-2"></i>
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;
}

function clearAlert(containerId) {
  const container = document.getElementById(containerId);
  if (container) container.innerHTML = "";
}

function scrollToSection(id) {
  const sec = document.getElementById(id);
  if (sec) sec.scrollIntoView({ behavior: "smooth" });
}

// ══════════════════════════════════════════
// HOME PAGE
// ══════════════════════════════════════════
function renderHome() {
  // Set default dates for quick book
  const cin = document.getElementById("hb-checkin");
  const cout = document.getElementById("hb-checkout");
  if (cin && !cin.value) cin.value = todayISO();
  if (cout && !cout.value) {
    const nextDay = new Date();
    nextDay.setDate(nextDay.getDate() + 2);
    cout.value = nextDay.toISOString().split("T")[0];
  }

  // Animated counters
  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const speed = Math.max(1, Math.floor(target / 40));
    const timer = setInterval(() => {
      count += speed;
      if (count >= target) {
        counter.textContent = target >= 1000 ? target.toLocaleString("en-IN") + "+" : target;
        clearInterval(timer);
      } else {
        counter.textContent = count.toLocaleString("en-IN");
      }
    }, 30);
  });
}

// ══════════════════════════════════════════
// ROOMS BROWSING
// ══════════════════════════════════════════
function renderRooms() {
  const typeFilter = document.getElementById("filter-type") ? document.getElementById("filter-type").value : "";
  const priceFilter = document.getElementById("filter-price") ? document.getElementById("filter-price").value : "";
  const availFilter = document.getElementById("filter-avail") ? document.getElementById("filter-avail").value : "";

  let rooms = [...DB.rooms];
  if (typeFilter) rooms = rooms.filter(r => r.type === typeFilter);
  if (priceFilter) rooms = rooms.filter(r => r.price <= parseInt(priceFilter, 10));
  if (availFilter === "available") rooms = rooms.filter(r => r.available);

  // Render Grid View
  const grid = document.getElementById("rooms-grid");
  if (grid) {
    if (rooms.length === 0) {
      grid.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="fa-solid fa-bed text-muted display-4 mb-3"></i>
          <h5 class="text-muted">No rooms match your chosen filters.</h5>
          <button class="btn btn-outline-resort btn-sm mt-2" onclick="clearRoomFilters()">Reset Filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = rooms.map(room => `
        <div class="col-md-6 col-lg-4">
          <div class="room-card-resort">
            <div class="room-card-resort-img" style="background-image:url('${room.image}')">
              <span class="room-type-pill">${room.type}</span>
              ${!room.available ? `<div class="room-unavail-banner">Reserved</div>` : ""}
            </div>
            <div class="room-card-body-resort">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="fw-bold mb-0">${room.name}</h5>
                <span class="badge bg-light text-dark border">#${room.number}</span>
              </div>
              <p class="text-muted small mb-3">${room.description}</p>
              
              <div class="d-flex flex-wrap gap-1 mb-3">
                ${room.features.slice(0, 4).map(f => `<span class="feature-pill"><i class="fa-solid fa-check text-resort me-1"></i>${f}</span>`).join("")}
              </div>

              <div class="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                <div>
                  <div class="room-price-resort">${formatRupees(room.price)} <span>/ night</span></div>
                  <div class="text-muted small"><i class="fa-solid fa-user-group me-1"></i>Up to ${room.capacity} guests &bull; ${room.beds}</div>
                </div>
                ${room.available ? `
                  <button class="btn btn-resort btn-sm px-3" onclick="selectRoomForBooking(${room.id})">
                    <i class="fa-solid fa-calendar-check me-1"></i>Book
                  </button>
                ` : `
                  <button class="btn btn-outline-secondary btn-sm" disabled>Unavailable</button>
                `}
              </div>
            </div>
          </div>
        </div>
      `).join("");
    }
  }

  // Render List View Table
  const tbody = document.getElementById("rooms-list-tbody");
  if (tbody) {
    tbody.innerHTML = rooms.map(room => `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <img src="${room.image}" class="rounded" style="width:48px;height:48px;object-fit:cover;" alt="room" />
            <div>
              <div class="fw-bold">${room.name}</div>
              <small class="text-muted">Room ${room.number} &bull; Floor ${room.floor}</small>
            </div>
          </div>
        </td>
        <td><span class="badge bg-light text-dark text-uppercase border">${room.type}</span></td>
        <td>${room.beds}</td>
        <td>${room.capacity} Guest${room.capacity > 1 ? "s" : ""}</td>
        <td class="fw-bold text-resort">${formatRupees(room.price)}</td>
        <td>
          <span class="status-badge ${room.available ? 'badge-confirmed' : 'badge-cancelled'}">
            ${room.available ? 'Available' : 'Occupied'}
          </span>
        </td>
        <td>
          ${room.available ? `
            <button class="btn btn-resort btn-sm" onclick="selectRoomForBooking(${room.id})">
              Book Now
            </button>
          ` : `
            <button class="btn btn-sm btn-outline-secondary" disabled>Unavailable</button>
          `}
        </td>
      </tr>
    `).join("");

    // Initialize or refresh DataTable
    if ($.fn.DataTable.isDataTable('#rooms-table')) {
      $('#rooms-table').DataTable().destroy();
    }
    dtRoomsList = $('#rooms-table').DataTable({
      pageLength: 5,
      lengthChange: false,
      info: false,
      ordering: true,
      searching: false
    });
  }
}

function clearRoomFilters() {
  if (document.getElementById("filter-type")) document.getElementById("filter-type").value = "";
  if (document.getElementById("filter-price")) document.getElementById("filter-price").value = "";
  if (document.getElementById("filter-avail")) document.getElementById("filter-avail").value = "";
  renderRooms();
}

function switchRoomView(mode, btn) {
  document.querySelectorAll("#roomTabs .nav-link").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const grid = document.getElementById("room-grid-view");
  const list = document.getElementById("room-list-view");
  if (mode === "grid") {
    grid.style.display = "block";
    list.style.display = "none";
  } else {
    grid.style.display = "none";
    list.style.display = "block";
  }
}

function selectRoomForBooking(roomId) {
  APP.selectedRoom = DB.rooms.find(r => r.id === roomId);
  if (!APP.selectedRoom) return;
  navigate("booking");
}

// ══════════════════════════════════════════
// GUEST BOOKING FLOW
// ══════════════════════════════════════════
function renderBooking() {
  const room = APP.selectedRoom;
  if (!room) {
    navigate("rooms");
    return;
  }

  document.getElementById("bk-room-name").textContent = room.name;
  document.getElementById("bk-room-number").textContent = `Room ${room.number}`;
  document.getElementById("bk-room-type").textContent = capitalize(room.type);
  document.getElementById("bk-room-price").textContent = `${formatRupees(room.price)} / night`;

  const today = todayISO();
  const cin = document.getElementById("bk-checkin");
  const cout = document.getElementById("bk-checkout");
  cin.min = today;
  cout.min = today;

  // Use home page dates if set, or defaults
  const hbCin = document.getElementById("hb-checkin");
  const hbCout = document.getElementById("hb-checkout");
  cin.value = (hbCin && hbCin.value) ? hbCin.value : today;
  if (hbCout && hbCout.value && hbCout.value > cin.value) {
    cout.value = hbCout.value;
  } else {
    const next = new Date();
    next.setDate(next.getDate() + 2);
    cout.value = next.toISOString().split("T")[0];
  }

  clearAlert("bk-alert");
  updateBookingSummary();
}

function updateBookingSummary() {
  const cin = document.getElementById("bk-checkin").value;
  const cout = document.getElementById("bk-checkout").value;
  const box = document.getElementById("bk-summary-box");

  if (!cin || !cout || cin >= cout || !APP.selectedRoom) {
    if (box) box.style.display = "none";
    return;
  }

  const nights = nightsBetween(cin, cout);
  const total = nights * APP.selectedRoom.price;

  document.getElementById("bk-nights-val").textContent = `${nights} night${nights > 1 ? 's' : ''}`;
  document.getElementById("bk-rate-val").textContent = `${formatRupees(APP.selectedRoom.price)} / night`;
  document.getElementById("bk-total-val").textContent = formatRupees(total);
  if (box) box.style.display = "block";
}

function hasBookingConflict(roomId, checkIn, checkOut, excludeBookingId = null) {
  return DB.bookings.find(b =>
    b.roomId === roomId &&
    b.id !== excludeBookingId &&
    b.status !== "cancelled" &&
    checkIn < b.checkOut &&
    checkOut > b.checkIn
  );
}

function submitBooking(e) {
  e.preventDefault();
  const cin = document.getElementById("bk-checkin").value;
  const cout = document.getElementById("bk-checkout").value;
  const adults = parseInt(document.getElementById("bk-adults").value, 10) || 1;
  const children = parseInt(document.getElementById("bk-children").value, 10) || 0;
  const specialReq = document.getElementById("bk-special").value.trim();

  if (!cin || !cout) {
    showAlert("bk-alert", "Please select valid check-in and check-out dates.", "danger");
    return;
  }
  if (cin >= cout) {
    showAlert("bk-alert", "Check-out date must be strictly after check-in date.", "danger");
    return;
  }
  if (adults + children > APP.selectedRoom.capacity) {
    showAlert("bk-alert", `This room accommodates maximum ${APP.selectedRoom.capacity} guest(s). Please adjust guest count or pick a larger room.`, "danger");
    return;
  }
  const conflict = hasBookingConflict(APP.selectedRoom.id, cin, cout);
  if (conflict) {
    showAlert(
      "bk-alert",
      `This room is already booked from ${fmtDate(conflict.checkIn)} to ${fmtDate(conflict.checkOut)}. Please choose different dates or another room.`,
      "danger"
    );
    return;
  }

  const nights = nightsBetween(cin, cout);
  APP.bookingDraft = {
    room: APP.selectedRoom,
    checkIn: cin,
    checkOut: cout,
    nights: nights,
    adults: adults,
    children: children,
    total: nights * APP.selectedRoom.price,
    specialReq: specialReq
  };

  navigate("guest-details");
}

function toggleInlineAccountFields() {
  const cb = document.getElementById("gd-create-account");
  const fields = document.getElementById("gd-inline-account-fields");
  const uname = document.getElementById("gd-acc-username");
  const pwd = document.getElementById("gd-acc-password");
  if (!cb || !fields) return;
  const checked = cb.checked;
  fields.style.display = checked ? "flex" : "none";
  if (uname) uname.required = checked;
  if (pwd) pwd.required = checked;
}

function renderGuestDetails() {
  clearAlert("gd-alert");
  if (!APP.bookingDraft) {
    navigate("rooms");
    return;
  }
  const b = APP.bookingDraft;
  document.getElementById("gd-sum-room").textContent = `${b.room.name} (#${b.room.number})`;
  document.getElementById("gd-sum-checkin").textContent = fmtDate(b.checkIn);
  document.getElementById("gd-sum-checkout").textContent = fmtDate(b.checkOut);
  document.getElementById("gd-sum-nights").textContent = `${b.nights} night${b.nights > 1 ? 's' : ''}`;
  document.getElementById("gd-sum-total").textContent = formatRupees(b.total);

  const authBanner = document.getElementById("gd-auth-banner");
  const createWrap = document.getElementById("gd-create-account-wrap");
  const createCb = document.getElementById("gd-create-account");
  if (createCb) {
    createCb.checked = false;
    toggleInlineAccountFields();
  }

  if (APP.user && APP.user.role === "customer") {
    if (createWrap) createWrap.style.display = "none";
    if (authBanner) {
      authBanner.innerHTML = `
        <div class="alert alert-success py-2 small mb-3">
          <i class="fa-solid fa-user-check me-2"></i>Signed in as <strong>${APP.user.name}</strong>. Your booking will be saved to <strong>My Bookings</strong>.
        </div>
      `;
    }
    const guest = DB.guests.find(g => g.id === APP.user.guestId);
    if (guest) {
      document.getElementById("gd-email").value = guest.email || "";
      document.getElementById("gd-firstname").value = guest.firstName || "";
      document.getElementById("gd-lastname").value = guest.lastName || "";
      document.getElementById("gd-phone").value = guest.phone || "";
      document.getElementById("gd-dob").value = guest.dob || "";
      document.getElementById("gd-address").value = guest.address || "";
      document.getElementById("gd-idtype").value = guest.idType || "Aadhaar Card";
      document.getElementById("gd-idnumber").value = guest.idNumber || "";
      APP.editGuestId = guest.id;
    }
  } else {
    if (createWrap) createWrap.style.display = "block";
    if (authBanner) {
      authBanner.innerHTML = `
        <div class="alert alert-light border py-2 small mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span><i class="fa-regular fa-user me-2 text-resort"></i>Already have a customer account? Sign in to auto-fill &amp; track your stay.</span>
          <button type="button" class="btn btn-outline-resort btn-sm" onclick="showLoginPage('signin', 'guest-details')">Sign In</button>
        </div>
      `;
    }
  }
}

function lookupGuest() {
  const email = document.getElementById("gd-email").value.trim().toLowerCase();
  if (!email) return;

  const found = DB.guests.find(g => g.email.toLowerCase() === email);
  if (found) {
    document.getElementById("gd-firstname").value = found.firstName;
    document.getElementById("gd-lastname").value = found.lastName;
    document.getElementById("gd-phone").value = found.phone;
    document.getElementById("gd-dob").value = found.dob || "";
    document.getElementById("gd-address").value = found.address || "";
    document.getElementById("gd-idtype").value = found.idType || "Aadhaar Card";
    document.getElementById("gd-idnumber").value = found.idNumber || "";
    showAlert("gd-alert", `Welcome back, ${found.firstName}! Your details have been auto-filled.`, "info");
    APP.editGuestId = found.id;
  } else {
    APP.editGuestId = null;
  }
}

function submitGuestDetails(e) {
  e.preventDefault();
  const firstName = document.getElementById("gd-firstname").value.trim();
  const lastName = document.getElementById("gd-lastname").value.trim();
  const email = document.getElementById("gd-email").value.trim();
  const phone = document.getElementById("gd-phone").value.trim();
  const dob = document.getElementById("gd-dob").value;
  const address = document.getElementById("gd-address").value.trim();
  const idType = document.getElementById("gd-idtype").value;
  const idNumber = document.getElementById("gd-idnumber").value.trim();

  if (!firstName || !lastName || !email || !phone || !idNumber) {
    showAlert("gd-alert", "Please fill in all required fields indicated with *.", "danger");
    return;
  }

  const createAcc = document.getElementById("gd-create-account")?.checked && (!APP.user || APP.user.role !== "customer");
  let accUsername = "";
  let accPassword = "";
  if (createAcc) {
    accUsername = document.getElementById("gd-acc-username").value.trim();
    accPassword = document.getElementById("gd-acc-password").value;
    if (!accUsername || accPassword.length < 6) {
      showAlert("gd-alert", "Please enter a username and a password (min 6 characters) to create your account.", "danger");
      return;
    }
    if (DB.users.some(u => u.username.toLowerCase() === accUsername.toLowerCase())) {
      showAlert("gd-alert", "That username is already taken. Please choose another.", "danger");
      return;
    }
    if (DB.users.some(u => u.email && u.email.toLowerCase() === email.toLowerCase())) {
      showAlert("gd-alert", "An account with this email already exists. Please sign in above.", "danger");
      return;
    }
  }

  let guest;
  if (APP.editGuestId) {
    guest = DB.guests.find(g => g.id === APP.editGuestId);
    if (guest) {
      Object.assign(guest, { firstName, lastName, email, phone, dob, address, idType, idNumber });
    }
  } else {
    guest = {
      id: DB.guests.length > 0 ? Math.max(...DB.guests.map(g => g.id)) + 1 : 1,
      firstName, lastName, email, phone, dob, address, idType, idNumber
    };
    DB.guests.push(guest);
  }

  if (createAcc && guest) {
    const newUserId = DB.users.length > 0 ? Math.max(...DB.users.map(u => u.id || 0)) + 1 : 1;
    const newUser = {
      id: newUserId,
      username: accUsername,
      email,
      password: accPassword,
      role: "customer",
      name: `${firstName} ${lastName}`,
      guestId: guest.id,
      createdAt: todayISO()
    };
    DB.users.push(newUser);
    APP.user = newUser;
    saveSession();
    updateTopNav();
  }

  saveDB();
  APP.guestDraft = guest;
  navigate("payment");
}

function renderPayment() {
  clearAlert("pay-alert");
  if (!APP.bookingDraft || !APP.guestDraft) {
    navigate("rooms");
    return;
  }
  const b = APP.bookingDraft;
  const g = APP.guestDraft;

  document.getElementById("pay-guest").textContent = `${g.firstName} ${g.lastName}`;
  document.getElementById("pay-room").textContent = `${b.room.name} (#${b.room.number})`;
  document.getElementById("pay-checkin").textContent = fmtDate(b.checkIn);
  document.getElementById("pay-checkout").textContent = fmtDate(b.checkOut);
  document.getElementById("pay-nights").textContent = `${b.nights} night${b.nights > 1 ? 's' : ''}`;
  document.getElementById("pay-rate").textContent = formatRupees(b.room.price);
  document.getElementById("pay-total").textContent = formatRupees(b.total);

  toggleCardFields();
}

function toggleCardFields() {
  const method = document.getElementById("pay-method").value;
  const cardFields = document.getElementById("card-fields");
  const upiFields = document.getElementById("upi-fields");

  if (cardFields) cardFields.style.display = method === "Card" ? "block" : "none";
  if (upiFields) upiFields.style.display = method === "UPI" ? "block" : "none";
}

function formatCardNumber(input) {
  let val = input.value.replace(/\D/g, "").slice(0, 16);
  input.value = val.replace(/(.{4})/g, "$1 ").trim();
}

function submitPayment(e) {
  e.preventDefault();
  const method = document.getElementById("pay-method").value;

  if (method === "Card") {
    const cardNum = document.getElementById("card-number").value.replace(/\s/g, "");
    const expiry = document.getElementById("card-expiry").value.trim();
    const cvv = document.getElementById("card-cvv").value.trim();
    if (cardNum.length < 16 || !expiry || cvv.length < 3) {
      showAlert("pay-alert", "Please provide a valid 16-digit card number, MM/YY expiry, and CVV.", "danger");
      return;
    }
  } else if (method === "UPI") {
    const upi = document.getElementById("upi-id").value.trim();
    if (!upi.includes("@")) {
      showAlert("pay-alert", "Please enter a valid UPI Virtual Payment Address (e.g. name@upi).", "danger");
      return;
    }
  }

  const b = APP.bookingDraft;
  const g = APP.guestDraft;

  // Create new booking record
  const newBookingId = DB.bookings.length > 0 ? Math.max(...DB.bookings.map(bk => bk.id)) + 1 : 1001;
  const newBooking = {
    id: newBookingId,
    guestId: g.id,
    roomId: b.room.id,
    checkIn: b.checkIn,
    checkOut: b.checkOut,
    nights: b.nights,
    adults: b.adults,
    children: b.children,
    status: "confirmed",
    specialReq: b.specialReq,
    createdAt: todayISO()
  };
  DB.bookings.push(newBooking);

  // Create new payment record
  const newPayId = DB.payments.length > 0 ? Math.max(...DB.payments.map(p => p.id)) + 1 : 2001;
  const newPayment = {
    id: newPayId,
    bookingId: newBooking.id,
    amount: b.total,
    method: method,
    status: method === "Cash" ? "unpaid" : "paid",
    paidAt: method === "Cash" ? "" : todayISO(),
    ref: "TXN-" + Math.random().toString(36).substring(2, 8).toUpperCase()
  };
  DB.payments.push(newPayment);

  // Mark room as occupied if checkIn is today
  const targetRoom = DB.rooms.find(r => r.id === b.room.id);
  if (targetRoom && b.checkIn <= todayISO()) {
    targetRoom.available = false;
  }

  APP.lastBooking = newBooking;
  APP.lastPayment = newPayment;
  saveDB();

  navigate("confirmation");
}

function renderConfirmation() {
  const bk = APP.lastBooking;
  const py = APP.lastPayment;
  if (!bk || !py) {
    navigate("home");
    return;
  }

  const guest = DB.guests.find(g => g.id === bk.guestId);
  const room = DB.rooms.find(r => r.id === bk.roomId);

  document.getElementById("conf-booking-id").textContent = `#${bk.id}`;
  const bookedOnEl = document.getElementById("conf-booked-on");
  if (bookedOnEl) bookedOnEl.textContent = fmtDate(bk.createdAt);
  const statusEl = document.getElementById("conf-status");
  if (statusEl) statusEl.innerHTML = `<span class="status-badge badge-${bk.status}">${bk.status}</span>`;
  document.getElementById("conf-guest").textContent = guest ? `${guest.firstName} ${guest.lastName}` : "—";
  document.getElementById("conf-room").textContent = room ? `${room.name} (Room ${room.number})` : "—";
  document.getElementById("conf-checkin").textContent = fmtDate(bk.checkIn);
  document.getElementById("conf-checkout").textContent = fmtDate(bk.checkOut);
  document.getElementById("conf-nights").textContent = `${bk.nights} night${bk.nights > 1 ? 's' : ''}`;
  document.getElementById("conf-amount").textContent = formatRupees(py.amount);
  document.getElementById("conf-method").textContent = py.method;
  document.getElementById("conf-ref").textContent = py.ref || "Pending Cash Payment";
}

// ══════════════════════════════════════════
// STAFF DASHBOARD & CHARTS
// ══════════════════════════════════════════
function renderDashboard() {
  // Update timestamp
  const now = new Date();
  const dtEl = document.getElementById("dash-datetime");
  if (dtEl) dtEl.textContent = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  const total = DB.bookings.length;
  const confirmed = DB.bookings.filter(b => b.status === "confirmed").length;
  const pending = DB.bookings.filter(b => b.status === "pending").length;
  const checkedIn = DB.bookings.filter(b => b.status === "checked-in").length;
  const revenue = DB.payments.filter(p => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);
  const unpaid = DB.payments.filter(p => p.status === "unpaid").length;
  const availRooms = DB.rooms.filter(r => r.available).length;
  const totalGuests = DB.guests.length;

  document.getElementById("dash-total").textContent = total;
  document.getElementById("dash-confirmed").textContent = confirmed;
  document.getElementById("dash-pending").textContent = pending;
  document.getElementById("dash-checkedin").textContent = checkedIn;
  document.getElementById("dash-revenue").textContent = formatRupees(revenue);
  document.getElementById("dash-unpaid").textContent = unpaid;
  document.getElementById("dash-available").textContent = `${availRooms} / ${DB.rooms.length}`;
  document.getElementById("dash-guests").textContent = totalGuests;

  // Recent Bookings Table
  const tbody = document.getElementById("dash-recent-tbody");
  if (tbody) {
    const recent = [...DB.bookings].slice(-5).reverse();
    tbody.innerHTML = recent.map(b => {
      const guest = DB.guests.find(g => g.id === b.guestId);
      const room = DB.rooms.find(r => r.id === b.roomId);
      return `
        <tr>
          <td><span class="fw-bold text-resort">#${b.id}</span></td>
          <td>${guest ? `${guest.firstName} ${guest.lastName}` : "—"}</td>
          <td>${room ? `${room.name} (#${room.number})` : "—"}</td>
          <td>${fmtDate(b.checkIn)}</td>
          <td>${fmtDate(b.checkOut)}</td>
          <td><span class="status-badge badge-${b.status}">${b.status}</span></td>
        </tr>
      `;
    }).join("");
  }

  // Dashboard Charts
  initDashCharts();
}

function initDashCharts() {
  // Monthly Revenue Chart
  const revCtx = document.getElementById("dash-revenue-chart");
  if (revCtx) {
    if (charts.dashRevenue) charts.dashRevenue.destroy();
    charts.dashRevenue = new Chart(revCtx, {
      type: "bar",
      data: {
        labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        datasets: [{
          label: "Revenue (₹)",
          data: [120000, 185000, 160000, 210000, 280000, 314000, 420000],
          backgroundColor: "#8B6914",
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => " " + formatRupees(context.raw)
            }
          }
        },
        scales: {
          y: {
            ticks: {
              callback: (val) => "₹" + (val / 1000) + "k"
            },
            grid: { color: "#f0f0f0" }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // Status Donut Chart
  const statusCtx = document.getElementById("dash-status-chart");
  if (statusCtx) {
    if (charts.dashStatus) charts.dashStatus.destroy();
    const confirmed = DB.bookings.filter(b => b.status === "confirmed").length;
    const pending = DB.bookings.filter(b => b.status === "pending").length;
    const checkedIn = DB.bookings.filter(b => b.status === "checked-in").length;
    const cancelled = DB.bookings.filter(b => b.status === "cancelled").length;

    charts.dashStatus = new Chart(statusCtx, {
      type: "doughnut",
      data: {
        labels: ["Confirmed", "Pending", "Checked In", "Cancelled"],
        datasets: [{
          data: [confirmed, pending, checkedIn, cancelled],
          backgroundColor: ["#198754", "#ffc107", "#0dcaf0", "#dc3545"],
          borderWidth: 2,
          borderColor: "#fff"
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } }
        },
        cutout: "68%"
      }
    });
  }
}

// ══════════════════════════════════════════
// CRUD: MANAGE BOOKINGS
// ══════════════════════════════════════════
function renderManageBookings() {
  const statusFilter = document.getElementById("mb-filter-status") ? document.getElementById("mb-filter-status").value : "";
  const searchFilter = document.getElementById("mb-search") ? document.getElementById("mb-search").value.toLowerCase().trim() : "";

  let bookings = [...DB.bookings];
  if (statusFilter) bookings = bookings.filter(b => b.status === statusFilter);

  if (searchFilter) {
    bookings = bookings.filter(b => {
      const g = DB.guests.find(g => g.id === b.guestId);
      const r = DB.rooms.find(r => r.id === b.roomId);
      const guestName = g ? `${g.firstName} ${g.lastName}`.toLowerCase() : "";
      const roomName = r ? `${r.name} ${r.number}`.toLowerCase() : "";
      return b.id.toString().includes(searchFilter) || guestName.includes(searchFilter) || roomName.includes(searchFilter);
    });
  }

  const tbody = document.getElementById("mb-tbody");
  if (!tbody) return;

  tbody.innerHTML = bookings.map(b => {
    const guest = DB.guests.find(g => g.id === b.guestId);
    const room = DB.rooms.find(r => r.id === b.roomId);
    const pay = DB.payments.find(p => p.bookingId === b.id);
    const payStatus = pay ? pay.status : "unpaid";

    return `
      <tr>
        <td><strong class="text-resort">#${b.id}</strong></td>
        <td>
          <div class="fw-semibold">${guest ? `${guest.firstName} ${guest.lastName}` : "—"}</div>
          <small class="text-muted">${guest ? guest.phone : ""}</small>
        </td>
        <td>
          <div>${room ? room.name : "—"}</div>
          <small class="text-muted">Room ${room ? room.number : "—"}</small>
        </td>
        <td>${fmtDate(b.checkIn)}</td>
        <td>${fmtDate(b.checkOut)}</td>
        <td>${b.nights}n</td>
        <td><span class="status-badge badge-${b.status}">${b.status}</span></td>
        <td><span class="status-badge badge-${payStatus}">${payStatus}</span></td>
        <td>
          <div class="btn-group btn-group-sm">
            ${b.status === "pending" ? `
              <button class="btn btn-outline-success" title="Confirm" onclick="quickUpdateBookingStatus(${b.id}, 'confirmed')">
                <i class="fa-solid fa-check"></i>
              </button>
            ` : ""}
            ${b.status === "confirmed" ? `
              <button class="btn btn-outline-info" title="Check In" onclick="quickUpdateBookingStatus(${b.id}, 'checked-in')">
                <i class="fa-solid fa-key"></i>
              </button>
            ` : ""}
            <button class="btn btn-outline-primary" title="Edit" onclick="openEditBookingModal(${b.id})">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn btn-outline-danger" title="Delete" onclick="confirmDeleteBooking(${b.id})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Initialize or reinitialize DataTable
  if ($.fn.DataTable.isDataTable('#bookings-dt')) {
    $('#bookings-dt').DataTable().destroy();
  }
  dtBookings = $('#bookings-dt').DataTable({
    pageLength: 8,
    order: [[0, "desc"]],
    responsive: true,
    dom: '<"top">rt<"bottom d-flex justify-content-between align-items-center mt-3"ip><"clear">'
  });
}

function quickUpdateBookingStatus(bookingId, newStatus) {
  const b = DB.bookings.find(bk => bk.id === bookingId);
  if (b) {
    b.status = newStatus;
    saveDB();
    renderManageBookings();
  }
}

function openAddBookingModal() {
  APP.editingBookingId = null;
  document.getElementById("bookingModalTitle").innerHTML = `<i class="fa-solid fa-calendar-plus me-2 text-resort"></i>New Booking`;
  clearAlert("bm-alert");

  populateGuestDropdown("bm-guest");
  populateRoomDropdown("bm-room");

  document.getElementById("bm-checkin").value = todayISO();
  const next = new Date();
  next.setDate(next.getDate() + 2);
  document.getElementById("bm-checkout").value = next.toISOString().split("T")[0];
  document.getElementById("bm-adults").value = 1;
  document.getElementById("bm-children").value = 0;
  document.getElementById("bm-status").value = "confirmed";
  document.getElementById("bm-special").value = "";

  const modal = new bootstrap.Modal(document.getElementById("bookingModal"));
  modal.show();
}

function openEditBookingModal(bookingId) {
  APP.editingBookingId = bookingId;
  const b = DB.bookings.find(bk => bk.id === bookingId);
  if (!b) return;

  document.getElementById("bookingModalTitle").innerHTML = `<i class="fa-solid fa-pen-to-square me-2 text-resort"></i>Edit Booking #${b.id}`;
  clearAlert("bm-alert");

  populateGuestDropdown("bm-guest", b.guestId);
  populateRoomDropdown("bm-room", b.roomId);

  document.getElementById("bm-checkin").value = b.checkIn;
  document.getElementById("bm-checkout").value = b.checkOut;
  document.getElementById("bm-adults").value = b.adults;
  document.getElementById("bm-children").value = b.children;
  document.getElementById("bm-status").value = b.status;
  document.getElementById("bm-special").value = b.specialReq || "";

  const modal = new bootstrap.Modal(document.getElementById("bookingModal"));
  modal.show();
}

function saveBookingModal() {
  const guestId = parseInt(document.getElementById("bm-guest").value, 10);
  const roomId = parseInt(document.getElementById("bm-room").value, 10);
  const checkIn = document.getElementById("bm-checkin").value;
  const checkOut = document.getElementById("bm-checkout").value;
  const adults = parseInt(document.getElementById("bm-adults").value, 10) || 1;
  const children = parseInt(document.getElementById("bm-children").value, 10) || 0;
  const status = document.getElementById("bm-status").value;
  const specialReq = document.getElementById("bm-special").value.trim();

  if (!guestId || !roomId || !checkIn || !checkOut) {
    showAlert("bm-alert", "Please fill in all required fields.", "danger");
    return;
  }
  if (checkIn >= checkOut) {
    showAlert("bm-alert", "Check-out must be after check-in.", "danger");
    return;
  }

  const room = DB.rooms.find(r => r.id === roomId);
  const nights = nightsBetween(checkIn, checkOut);
  const total = nights * (room ? room.price : 5000);

  if (APP.editingBookingId) {
    // Update
    const b = DB.bookings.find(bk => bk.id === APP.editingBookingId);
    if (b) {
      Object.assign(b, { guestId, roomId, checkIn, checkOut, nights, adults, children, status, specialReq });
      // Update payment record if total changed
      const pay = DB.payments.find(p => p.bookingId === b.id);
      if (pay) pay.amount = total;
    }
  } else {
    // Create
    const newId = DB.bookings.length > 0 ? Math.max(...DB.bookings.map(bk => bk.id)) + 1 : 1001;
    const newBk = { id: newId, guestId, roomId, checkIn, checkOut, nights, adults, children, status, specialReq, createdAt: todayISO() };
    DB.bookings.push(newBk);

    // Auto-create payment
    const newPayId = DB.payments.length > 0 ? Math.max(...DB.payments.map(p => p.id)) + 1 : 2001;
    DB.payments.push({
      id: newPayId,
      bookingId: newId,
      amount: total,
      method: "Cash",
      status: "unpaid",
      paidAt: "",
      ref: ""
    });
  }

  saveDB();
  bootstrap.Modal.getInstance(document.getElementById("bookingModal")).hide();
  renderManageBookings();
}

function confirmDeleteBooking(bookingId) {
  showDeleteConfirm(`Are you sure you want to delete Booking #${bookingId}?`, () => {
    DB.bookings = DB.bookings.filter(b => b.id !== bookingId);
    DB.payments = DB.payments.filter(p => p.bookingId !== bookingId);
    saveDB();
    renderManageBookings();
  });
}

// ══════════════════════════════════════════
// CRUD: MANAGE GUESTS
// ══════════════════════════════════════════
function renderManageGuests() {
  const search = document.getElementById("mg-search") ? document.getElementById("mg-search").value.toLowerCase().trim() : "";
  let guests = [...DB.guests];

  if (search) {
    guests = guests.filter(g =>
      `${g.firstName} ${g.lastName}`.toLowerCase().includes(search) ||
      g.email.toLowerCase().includes(search) ||
      g.phone.includes(search)
    );
  }

  const tbody = document.getElementById("mg-tbody");
  if (!tbody) return;

  tbody.innerHTML = guests.map(g => {
    const bookingCount = DB.bookings.filter(b => b.guestId === g.id).length;
    return `
      <tr>
        <td><strong>#${g.id}</strong></td>
        <td>
          <div class="fw-bold">${g.firstName} ${g.lastName}</div>
          <small class="text-muted">${g.address || "—"}</small>
        </td>
        <td><a href="mailto:${g.email}" class="text-decoration-none text-resort">${g.email}</a></td>
        <td>${g.phone}</td>
        <td>
          <div>${g.idType}</div>
          <small class="text-muted">${g.idNumber}</small>
        </td>
        <td>
          <span class="badge bg-light text-dark border">${bookingCount} booking${bookingCount !== 1 ? 's' : ''}</span>
        </td>
        <td>
          <div class="btn-group btn-group-sm">
            <button class="btn btn-outline-primary" title="Edit" onclick="openEditGuestModal(${g.id})">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn btn-outline-danger" title="Delete" onclick="confirmDeleteGuest(${g.id})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if ($.fn.DataTable.isDataTable('#guests-dt')) {
    $('#guests-dt').DataTable().destroy();
  }
  dtGuests = $('#guests-dt').DataTable({
    pageLength: 8,
    order: [[0, "asc"]],
    responsive: true,
    dom: '<"top">rt<"bottom d-flex justify-content-between align-items-center mt-3"ip><"clear">'
  });
}

function openAddGuestModal() {
  APP.editGuestId = null;
  document.getElementById("guestModalTitle").innerHTML = `<i class="fa-solid fa-user-plus me-2 text-resort"></i>Add Guest`;
  clearAlert("gm-alert");

  document.getElementById("gm-firstname").value = "";
  document.getElementById("gm-lastname").value = "";
  document.getElementById("gm-email").value = "";
  document.getElementById("gm-phone").value = "";
  document.getElementById("gm-dob").value = "";
  document.getElementById("gm-address").value = "";
  document.getElementById("gm-idtype").value = "Aadhaar Card";
  document.getElementById("gm-idnumber").value = "";

  const modal = new bootstrap.Modal(document.getElementById("guestModal"));
  modal.show();
}

function openEditGuestModal(guestId) {
  APP.editGuestId = guestId;
  const g = DB.guests.find(gst => gst.id === guestId);
  if (!g) return;

  document.getElementById("guestModalTitle").innerHTML = `<i class="fa-solid fa-user-pen me-2 text-resort"></i>Edit Guest #${g.id}`;
  clearAlert("gm-alert");

  document.getElementById("gm-firstname").value = g.firstName;
  document.getElementById("gm-lastname").value = g.lastName;
  document.getElementById("gm-email").value = g.email;
  document.getElementById("gm-phone").value = g.phone;
  document.getElementById("gm-dob").value = g.dob || "";
  document.getElementById("gm-address").value = g.address || "";
  document.getElementById("gm-idtype").value = g.idType || "Aadhaar Card";
  document.getElementById("gm-idnumber").value = g.idNumber || "";

  const modal = new bootstrap.Modal(document.getElementById("guestModal"));
  modal.show();
}

function saveGuestModal() {
  const firstName = document.getElementById("gm-firstname").value.trim();
  const lastName = document.getElementById("gm-lastname").value.trim();
  const email = document.getElementById("gm-email").value.trim();
  const phone = document.getElementById("gm-phone").value.trim();
  const dob = document.getElementById("gm-dob").value;
  const address = document.getElementById("gm-address").value.trim();
  const idType = document.getElementById("gm-idtype").value;
  const idNumber = document.getElementById("gm-idnumber").value.trim();

  if (!firstName || !lastName || !email || !phone) {
    showAlert("gm-alert", "First name, last name, email, and phone are mandatory.", "danger");
    return;
  }

  if (APP.editGuestId) {
    const g = DB.guests.find(gst => gst.id === APP.editGuestId);
    if (g) {
      Object.assign(g, { firstName, lastName, email, phone, dob, address, idType, idNumber });
    }
  } else {
    const newId = DB.guests.length > 0 ? Math.max(...DB.guests.map(g => g.id)) + 1 : 1;
    DB.guests.push({ id: newId, firstName, lastName, email, phone, dob, address, idType, idNumber });
  }

  saveDB();
  bootstrap.Modal.getInstance(document.getElementById("guestModal")).hide();
  renderManageGuests();
}

function confirmDeleteGuest(guestId) {
  showDeleteConfirm(`Are you sure you want to delete Guest #${guestId}? This may affect their booking history.`, () => {
    DB.guests = DB.guests.filter(g => g.id !== guestId);
    saveDB();
    renderManageGuests();
  });
}

// ══════════════════════════════════════════
// CRUD: MANAGE PAYMENTS
// ══════════════════════════════════════════
function renderManagePayments() {
  const statusFilter = document.getElementById("mp-filter-status") ? document.getElementById("mp-filter-status").value : "";
  let payments = [...DB.payments];
  if (statusFilter) payments = payments.filter(p => p.status === statusFilter);

  const tbody = document.getElementById("mp-tbody");
  if (!tbody) return;

  tbody.innerHTML = payments.map(p => {
    const bk = DB.bookings.find(b => b.id === p.bookingId);
    const guest = bk ? DB.guests.find(g => g.id === bk.guestId) : null;

    return `
      <tr>
        <td><strong>#${p.id}</strong></td>
        <td><a href="#" class="text-resort fw-semibold" onclick="viewBookingDetails(${p.bookingId});return false;">#${p.bookingId}</a></td>
        <td>${guest ? `${guest.firstName} ${guest.lastName}` : "—"}</td>
        <td class="fw-bold text-resort">${formatRupees(p.amount)}</td>
        <td><i class="fa-solid fa-wallet text-muted me-1"></i>${p.method || "—"}</td>
        <td><span class="status-badge badge-${p.status}">${p.status}</span></td>
        <td>${p.paidAt ? fmtDate(p.paidAt) : "—"}</td>
        <td><code class="text-dark">${p.ref || "—"}</code></td>
        <td>
          <div class="btn-group btn-group-sm">
            ${p.status !== "paid" ? `
              <button class="btn btn-outline-success" title="Mark as Paid" onclick="markPaymentPaid(${p.id})">
                <i class="fa-solid fa-check me-1"></i>Mark Paid
              </button>
            ` : ""}
            <button class="btn btn-outline-danger" title="Delete" onclick="confirmDeletePayment(${p.id})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if ($.fn.DataTable.isDataTable('#payments-dt')) {
    $('#payments-dt').DataTable().destroy();
  }
  dtPayments = $('#payments-dt').DataTable({
    pageLength: 8,
    order: [[0, "desc"]],
    responsive: true,
    dom: '<"top">rt<"bottom d-flex justify-content-between align-items-center mt-3"ip><"clear">'
  });
}

function markPaymentPaid(payId) {
  const p = DB.payments.find(pm => pm.id === payId);
  if (p) {
    p.status = "paid";
    p.paidAt = todayISO();
    p.ref = p.ref || ("TXN-" + Math.random().toString(36).substring(2, 8).toUpperCase());
    saveDB();
    renderManagePayments();
  }
}

function confirmDeletePayment(payId) {
  showDeleteConfirm(`Are you sure you want to remove Payment Record #${payId}?`, () => {
    DB.payments = DB.payments.filter(p => p.id !== payId);
    saveDB();
    renderManagePayments();
  });
}

// ══════════════════════════════════════════
// CRUD: MANAGE ROOMS (STAFF)
// ══════════════════════════════════════════
function renderManageRooms() {
  const tbody = document.getElementById("mr-tbody");
  if (!tbody) return;

  tbody.innerHTML = DB.rooms.map(r => `
    <tr>
      <td><strong>Room ${r.number}</strong></td>
      <td>
        <div class="d-flex align-items-center gap-2">
          <img src="${r.image}" class="rounded" style="width:40px;height:40px;object-fit:cover;" alt="room" />
          <div class="fw-semibold">${r.name}</div>
        </div>
      </td>
      <td><span class="badge bg-light text-dark text-uppercase border">${r.type}</span></td>
      <td>Floor ${r.floor}</td>
      <td>${r.beds}</td>
      <td>${r.capacity} Guests</td>
      <td class="fw-bold text-resort">${formatRupees(r.price)}</td>
      <td>
        <span class="status-badge ${r.available ? 'badge-confirmed' : 'badge-cancelled'}">
          ${r.available ? 'Available' : 'Reserved'}
        </span>
      </td>
      <td>
        <div class="btn-group btn-group-sm">
          <button class="btn btn-outline-secondary" title="Toggle Availability" onclick="toggleRoomAvailability(${r.id})">
            <i class="fa-solid fa-power-off"></i>
          </button>
          <button class="btn btn-outline-primary" title="Edit" onclick="openEditRoomModal(${r.id})">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="btn btn-outline-danger" title="Delete" onclick="confirmDeleteRoom(${r.id})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  if ($.fn.DataTable.isDataTable('#manage-rooms-dt')) {
    $('#manage-rooms-dt').DataTable().destroy();
  }
  dtManageRooms = $('#manage-rooms-dt').DataTable({
    pageLength: 8,
    order: [[0, "asc"]],
    responsive: true,
    dom: '<"top">rt<"bottom d-flex justify-content-between align-items-center mt-3"ip><"clear">'
  });
}

function toggleRoomAvailability(roomId) {
  const room = DB.rooms.find(r => r.id === roomId);
  if (room) {
    room.available = !room.available;
    saveDB();
    renderManageRooms();
  }
}

function openAddRoomModal() {
  APP.editingRoomId = null;
  document.getElementById("roomModalTitle").innerHTML = `<i class="fa-solid fa-door-open me-2 text-resort"></i>Add New Room`;
  clearAlert("rm-alert");

  document.getElementById("rm-number").value = "";
  document.getElementById("rm-name").value = "";
  document.getElementById("rm-type").value = "double";
  document.getElementById("rm-floor").value = 1;
  document.getElementById("rm-beds").value = "1 King Bed";
  document.getElementById("rm-capacity").value = 2;
  document.getElementById("rm-price").value = "";
  document.getElementById("rm-available").value = "true";
  document.getElementById("rm-description").value = "";

  const modal = new bootstrap.Modal(document.getElementById("roomModal"));
  modal.show();
}

function openEditRoomModal(roomId) {
  APP.editingRoomId = roomId;
  const r = DB.rooms.find(room => room.id === roomId);
  if (!r) return;

  document.getElementById("roomModalTitle").innerHTML = `<i class="fa-solid fa-pen-to-square me-2 text-resort"></i>Edit Room ${r.number}`;
  clearAlert("rm-alert");

  document.getElementById("rm-number").value = r.number;
  document.getElementById("rm-name").value = r.name;
  document.getElementById("rm-type").value = r.type;
  document.getElementById("rm-floor").value = r.floor;
  document.getElementById("rm-beds").value = r.beds;
  document.getElementById("rm-capacity").value = r.capacity;
  document.getElementById("rm-price").value = r.price;
  document.getElementById("rm-available").value = r.available ? "true" : "false";
  document.getElementById("rm-description").value = r.description || "";

  const modal = new bootstrap.Modal(document.getElementById("roomModal"));
  modal.show();
}

function saveRoomModal() {
  const number = document.getElementById("rm-number").value.trim();
  const name = document.getElementById("rm-name").value.trim();
  const type = document.getElementById("rm-type").value;
  const floor = parseInt(document.getElementById("rm-floor").value, 10) || 1;
  const beds = document.getElementById("rm-beds").value.trim();
  const capacity = parseInt(document.getElementById("rm-capacity").value, 10) || 2;
  const price = parseFloat(document.getElementById("rm-price").value) || 0;
  const available = document.getElementById("rm-available").value === "true";
  const description = document.getElementById("rm-description").value.trim();

  if (!number || !name || price <= 0) {
    showAlert("rm-alert", "Room number, name, and a valid price are required.", "danger");
    return;
  }

  if (APP.editingRoomId) {
    const r = DB.rooms.find(rm => rm.id === APP.editingRoomId);
    if (r) {
      Object.assign(r, { number, name, type, floor, beds, capacity, price, available, description });
    }
  } else {
    const newId = DB.rooms.length > 0 ? Math.max(...DB.rooms.map(rm => rm.id)) + 1 : 1;
    DB.rooms.push({
      id: newId,
      number, name, type, floor, beds, capacity, price, available, description,
      features: ["Air Conditioning", "WiFi", "En-suite Bath"],
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=80"
    });
  }

  saveDB();
  bootstrap.Modal.getInstance(document.getElementById("roomModal")).hide();
  renderManageRooms();
}

function confirmDeleteRoom(roomId) {
  showDeleteConfirm(`Are you sure you want to delete Room ${roomId}?`, () => {
    DB.rooms = DB.rooms.filter(r => r.id !== roomId);
    saveDB();
    renderManageRooms();
  });
}

// ══════════════════════════════════════════
// REPORTS & ANALYTICS
// ══════════════════════════════════════════
function renderReports() {
  const totalRev = DB.payments.filter(p => p.status === "paid").reduce((s, p) => s + p.amount, 0);
  const totalBk = DB.bookings.length;
  const avgStay = totalBk > 0 ? (DB.bookings.reduce((s, b) => s + b.nights, 0) / totalBk).toFixed(1) : 0;
  const occupiedCount = DB.rooms.filter(r => !r.available).length;
  const occRate = Math.round((occupiedCount / DB.rooms.length) * 100);

  document.getElementById("rpt-total-rev").textContent = formatRupees(totalRev);
  document.getElementById("rpt-total-bk").textContent = totalBk;
  document.getElementById("rpt-avg-stay").textContent = `${avgStay} Nights`;
  document.getElementById("rpt-occupancy").textContent = `${occRate}%`;

  initReportCharts();
}

function initReportCharts() {
  // 1. Monthly Revenue Bar Chart
  const revCtx = document.getElementById("report-revenue-chart");
  if (revCtx) {
    if (charts.reportRevenue) charts.reportRevenue.destroy();
    charts.reportRevenue = new Chart(revCtx, {
      type: "bar",
      data: {
        labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
        datasets: [{
          label: "Revenue",
          data: [95000, 140000, 185000, 160000, 210000, 280000, 314000],
          backgroundColor: "#8B6914",
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => " " + formatRupees(ctx.raw) } }
        },
        scales: {
          y: { ticks: { callback: v => "₹" + (v / 1000) + "k" }, grid: { color: "#f0f0f0" } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // 2. Status Doughnut Chart
  const statusCtx = document.getElementById("report-status-chart");
  if (statusCtx) {
    if (charts.reportStatus) charts.reportStatus.destroy();
    const confirmed = DB.bookings.filter(b => b.status === "confirmed").length;
    const pending = DB.bookings.filter(b => b.status === "pending").length;
    const checkedIn = DB.bookings.filter(b => b.status === "checked-in").length;
    const cancelled = DB.bookings.filter(b => b.status === "cancelled").length;

    charts.reportStatus = new Chart(statusCtx, {
      type: "doughnut",
      data: {
        labels: ["Confirmed", "Pending", "Checked In", "Cancelled"],
        datasets: [{
          data: [confirmed, pending, checkedIn, cancelled],
          backgroundColor: ["#198754", "#ffc107", "#0dcaf0", "#dc3545"],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom" }
        }
      }
    });
  }

  // 3. Room Demand Bar Chart
  const roomsCtx = document.getElementById("report-rooms-chart");
  if (roomsCtx) {
    if (charts.reportRooms) charts.reportRooms.destroy();
    const counts = { single: 0, double: 0, twin: 0, suite: 0, family: 0 };
    DB.bookings.forEach(b => {
      const r = DB.rooms.find(rm => rm.id === b.roomId);
      if (r && counts[r.type] !== undefined) counts[r.type]++;
    });

    charts.reportRooms = new Chart(roomsCtx, {
      type: "bar",
      data: {
        labels: ["Single", "Double", "Twin", "Suite", "Family"],
        datasets: [{
          label: "Bookings",
          data: Object.values(counts),
          backgroundColor: ["#0d6efd", "#20c997", "#6f42c1", "#8B6914", "#fd7e14"],
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: "#f0f0f0" } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // 4. Seasonal Demand Line Chart
  const seasonalCtx = document.getElementById("report-seasonal-chart");
  if (seasonalCtx) {
    if (charts.reportSeasonal) charts.reportSeasonal.destroy();
    charts.reportSeasonal = new Chart(seasonalCtx, {
      type: "line",
      data: {
        labels: ["Q1 (Jan-Mar)", "Q2 (Apr-Jun)", "Q3 (Jul-Sep)", "Q4 (Oct-Dec)"],
        datasets: [{
          label: "Occupancy %",
          data: [45, 62, 88, 96],
          borderColor: "#8B6914",
          backgroundColor: "rgba(139, 105, 20, 0.15)",
          fill: true,
          tension: 0.35,
          pointBackgroundColor: "#8B6914",
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { callback: v => v + "%" }, grid: { color: "#f0f0f0" } },
          x: { grid: { display: false } }
        }
      }
    });
  }
}

// ══════════════════════════════════════════
// MODAL & HELPER UTILITIES
// ══════════════════════════════════════════
function populateGuestDropdown(selectId, selectedId = null) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = DB.guests.map(g => `
    <option value="${g.id}" ${g.id === selectedId ? "selected" : ""}>
      ${g.firstName} ${g.lastName} (${g.phone})
    </option>
  `).join("");
}

function populateRoomDropdown(selectId, selectedId = null) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = DB.rooms.map(r => `
    <option value="${r.id}" ${r.id === selectedId ? "selected" : ""}>
      Room ${r.number} — ${r.name} (${formatRupees(r.price)}/night)
    </option>
  `).join("");
}

function showDeleteConfirm(message, onConfirm) {
  const msgEl = document.getElementById("confirm-delete-msg");
  const btn = document.getElementById("confirm-delete-btn");
  if (msgEl) msgEl.textContent = message;

  const modal = new bootstrap.Modal(document.getElementById("confirmDeleteModal"));
  btn.onclick = function() {
    onConfirm();
    modal.hide();
  };
  modal.show();
}

function viewBookingDetails(bookingId) {
  navigate("manage-bookings");
  const searchInput = document.getElementById("mb-search");
  if (searchInput) {
    searchInput.value = bookingId.toString();
    renderManageBookings();
  }
}

// ══════════════════════════════════════════
// CUSTOMER PORTAL (MY BOOKINGS & PROFILE)
// ══════════════════════════════════════════
function renderMyBookings() {
  if (!APP.user || APP.user.role !== "customer") {
    showLoginPage("signin", "my-bookings");
    return;
  }

  const guest = DB.guests.find(g => g.id === APP.user.guestId);
  const myBookings = DB.bookings.filter(b => b.guestId === APP.user.guestId);
  const subtitle = document.getElementById("cust-hero-subtitle");
  if (subtitle) {
    subtitle.textContent = `Welcome back, ${APP.user.name}${guest?.email ? ` (${guest.email})` : ""}. Check when you booked, manage upcoming stays, and view receipts.`;
  }

  const totalCount = myBookings.length;
  const upcomingCount = myBookings.filter(b => ["pending", "confirmed", "checked-in"].includes(b.status)).length;
  const totalSpent = myBookings
    .filter(b => b.status !== "cancelled")
    .reduce((sum, b) => {
      const py = DB.payments.find(p => p.bookingId === b.id);
      return sum + (py ? py.amount : 0);
    }, 0);
  const sortedDates = [...myBookings].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const lastBooked = sortedDates.length > 0 ? fmtDate(sortedDates[0].createdAt) : "No bookings yet";

  document.getElementById("cust-stat-total").textContent = totalCount;
  document.getElementById("cust-stat-upcoming").textContent = upcomingCount;
  document.getElementById("cust-stat-spent").textContent = formatRupees(totalSpent);
  document.getElementById("cust-stat-lastbooked").textContent = lastBooked;

  renderCustomerBookingsList();
  populateCustomerProfileForm(guest);
}

function switchCustomerTab(tab) {
  const bkTab = document.getElementById("cust-tab-bookings");
  const profTab = document.getElementById("cust-tab-profile");
  const bkBtn = document.getElementById("cust-tab-btn-bookings");
  const profBtn = document.getElementById("cust-tab-btn-profile");
  if (!bkTab || !profTab) return;

  if (tab === "profile") {
    bkTab.style.display = "none";
    profTab.style.display = "block";
    bkBtn.classList.remove("active");
    profBtn.classList.add("active");
  } else {
    bkTab.style.display = "block";
    profTab.style.display = "none";
    bkBtn.classList.add("active");
    profBtn.classList.remove("active");
  }
}

function renderCustomerBookingsList() {
  if (!APP.user || APP.user.role !== "customer") return;
  const listEl = document.getElementById("cust-bookings-list");
  const countEl = document.getElementById("cust-bk-count");
  if (!listEl) return;

  const query = (document.getElementById("cust-bk-search")?.value || "").trim().toLowerCase();
  const statusFilter = document.getElementById("cust-bk-status")?.value || "";

  let bookings = DB.bookings.filter(b => b.guestId === APP.user.guestId);
  if (statusFilter) bookings = bookings.filter(b => b.status === statusFilter);
  if (query) {
    bookings = bookings.filter(b => {
      const room = DB.rooms.find(r => r.id === b.roomId);
      const hay = `${b.id} ${b.createdAt} ${b.checkIn} ${b.checkOut} ${room ? room.name + " " + room.number : ""}`.toLowerCase();
      return hay.includes(query);
    });
  }

  bookings = [...bookings].sort((a, b) => b.id - a.id);
  if (countEl) countEl.textContent = `${bookings.length} booking${bookings.length === 1 ? "" : "s"}`;

  if (bookings.length === 0) {
    listEl.innerHTML = `
      <div class="col-12">
        <div class="card border-0 shadow-sm text-center py-5">
          <div class="card-body">
            <i class="fa-solid fa-suitcase-rolling text-muted display-4 mb-3"></i>
            <h5 class="fw-bold text-muted">No Bookings Found</h5>
            <p class="text-muted small mb-3">Ready for a relaxing getaway at Maple Leaf Resort?</p>
            <button class="btn btn-resort px-4" onclick="navigate('rooms')">
              <i class="fa-solid fa-door-open me-2"></i>Explore Rooms
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  listEl.innerHTML = bookings.map(b => {
    const room = DB.rooms.find(r => r.id === b.roomId);
    const py = DB.payments.find(p => p.bookingId === b.id);
    const totalAmount = py ? py.amount : (room ? b.nights * room.price : 0);
    const canModifyOrCancel = b.status === "pending" || b.status === "confirmed";

    return `
      <div class="col-12">
        <div class="card border-0 shadow-sm overflow-hidden">
          <div class="row g-0">
            <div class="col-md-3">
              <img src="${room ? room.image : ''}" alt="${room ? room.name : 'Room'}"
                   class="w-100 h-100" style="object-fit:cover;min-height:170px;max-height:220px;" />
            </div>
            <div class="col-md-9">
              <div class="card-body d-flex flex-column justify-content-between h-100">
                <div>
                  <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <div>
                      <span class="fw-bold text-resort me-2">Booking #${b.id}</span>
                      <span class="status-badge badge-${b.status}">${b.status}</span>
                    </div>
                    <div class="text-muted small">
                      <i class="fa-regular fa-calendar-check me-1 text-resort"></i>
                      Booked on: <strong>${fmtDate(b.createdAt)}</strong>
                    </div>
                  </div>

                  <h5 class="fw-bold mb-1">${room ? `${room.name} <span class="text-muted fw-normal fs-6">(Room ${room.number})</span>` : "Room"}</h5>
                  <div class="row g-2 text-muted small mt-2">
                    <div class="col-sm-4">
                      <i class="fa-solid fa-plane-arrival me-1 text-resort"></i>Check-in: <strong class="text-dark">${fmtDate(b.checkIn)}</strong>
                    </div>
                    <div class="col-sm-4">
                      <i class="fa-solid fa-plane-departure me-1 text-resort"></i>Check-out: <strong class="text-dark">${fmtDate(b.checkOut)}</strong>
                    </div>
                    <div class="col-sm-4">
                      <i class="fa-solid fa-moon me-1 text-resort"></i>${b.nights} night${b.nights > 1 ? "s" : ""} &bull; ${b.adults} Adult${b.adults > 1 ? "s" : ""}${b.children ? `, ${b.children} Child${b.children > 1 ? "ren" : ""}` : ""}
                    </div>
                  </div>
                  ${b.specialReq ? `<div class="small text-muted mt-2"><i class="fa-regular fa-comment-dots me-1"></i><em>${b.specialReq}</em></div>` : ""}
                </div>

                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 border-top pt-3 mt-3">
                  <div>
                    <span class="fw-bold text-resort fs-6 me-2">${formatRupees(totalAmount)}</span>
                    ${py ? `<span class="status-badge badge-${py.status}">${py.status}</span> <span class="text-muted small ms-1">(${py.method})</span>` : ""}
                  </div>
                  <div class="d-flex gap-2 flex-wrap">
                    <button class="btn btn-outline-secondary btn-sm" onclick="viewBookingReceipt(${b.id})">
                      <i class="fa-solid fa-file-invoice me-1"></i>Receipt
                    </button>
                    ${canModifyOrCancel ? `
                      <button class="btn btn-outline-resort btn-sm" onclick="openModifyBookingModal(${b.id})">
                        <i class="fa-solid fa-pen-to-square me-1"></i>Modify Dates
                      </button>
                      <button class="btn btn-outline-danger btn-sm" onclick="cancelCustomerBooking(${b.id})">
                        <i class="fa-solid fa-ban me-1"></i>Cancel
                      </button>
                    ` : ""}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function viewBookingReceipt(bookingId) {
  const b = DB.bookings.find(bk => bk.id === bookingId);
  if (!b) return;
  const guest = DB.guests.find(g => g.id === b.guestId);
  const room = DB.rooms.find(r => r.id === b.roomId);
  const py = DB.payments.find(p => p.bookingId === b.id);
  const total = py ? py.amount : (room ? b.nights * room.price : 0);

  const body = document.getElementById("receipt-modal-body");
  if (body) {
    body.innerHTML = `
      <div class="text-center mb-3">
        <h5 class="fw-bold text-resort mb-0"><i class="fa-solid fa-leaf me-1"></i>Maple Leaf Resort</h5>
        <small class="text-muted">Official Reservation Receipt</small>
      </div>
      <div class="summary-row"><span>Booking ID</span><strong class="text-resort">#${b.id}</strong></div>
      <div class="summary-row"><span>Booked On</span><strong>${fmtDate(b.createdAt)}</strong></div>
      <div class="summary-row"><span>Booking Status</span><span class="status-badge badge-${b.status}">${b.status}</span></div>
      <hr />
      <div class="summary-row"><span>Guest</span><strong>${guest ? `${guest.firstName} ${guest.lastName}` : "—"}</strong></div>
      <div class="summary-row"><span>Email / Phone</span><strong>${guest ? `${guest.email} / ${guest.phone}` : "—"}</strong></div>
      <div class="summary-row"><span>Room</span><strong>${room ? `${room.name} (#${room.number})` : "—"}</strong></div>
      <div class="summary-row"><span>Check-in</span><strong>${fmtDate(b.checkIn)}</strong></div>
      <div class="summary-row"><span>Check-out</span><strong>${fmtDate(b.checkOut)}</strong></div>
      <div class="summary-row"><span>Duration</span><strong>${b.nights} night${b.nights > 1 ? "s" : ""}</strong></div>
      <hr />
      <div class="summary-row"><span>Total Amount</span><strong class="text-resort fs-6">${formatRupees(total)}</strong></div>
      <div class="summary-row"><span>Payment Status</span><span class="status-badge badge-${py ? py.status : 'unpaid'}">${py ? py.status : 'unpaid'}</span></div>
      <div class="summary-row"><span>Method</span><strong>${py ? py.method : "—"}</strong></div>
      <div class="summary-row"><span>Reference</span><strong class="font-monospace">${py && py.ref ? py.ref : "Pending"}</strong></div>
    `;
  }
  new bootstrap.Modal(document.getElementById("receiptModal")).show();
}

function openModifyBookingModal(bookingId) {
  const b = DB.bookings.find(bk => bk.id === bookingId);
  if (!b) return;
  const room = DB.rooms.find(r => r.id === b.roomId);
  APP.modifyingBookingId = bookingId;

  clearAlert("mod-bk-alert");
  document.getElementById("mod-bk-id-label").textContent = `#${b.id}`;
  document.getElementById("mod-bk-room-name").textContent = room ? `${room.name} (Room ${room.number})` : "Room";
  document.getElementById("mod-bk-rate-label").textContent = room ? `${formatRupees(room.price)} / night (Max ${room.capacity} guests)` : "";

  const cin = document.getElementById("mod-bk-checkin");
  const cout = document.getElementById("mod-bk-checkout");
  cin.min = todayISO();
  cout.min = todayISO();
  cin.value = b.checkIn;
  cout.value = b.checkOut;

  document.getElementById("mod-bk-adults").value = b.adults;
  document.getElementById("mod-bk-children").value = b.children;
  document.getElementById("mod-bk-special").value = b.specialReq || "";

  updateModifySummary();
  new bootstrap.Modal(document.getElementById("modifyBookingModal")).show();
}

function updateModifySummary() {
  const b = DB.bookings.find(bk => bk.id === APP.modifyingBookingId);
  const room = b ? DB.rooms.find(r => r.id === b.roomId) : null;
  const cin = document.getElementById("mod-bk-checkin").value;
  const cout = document.getElementById("mod-bk-checkout").value;
  if (!room || !cin || !cout || cin >= cout) {
    document.getElementById("mod-bk-nights").textContent = "—";
    document.getElementById("mod-bk-total").textContent = "—";
    return;
  }
  const nights = nightsBetween(cin, cout);
  document.getElementById("mod-bk-nights").textContent = `${nights} night${nights > 1 ? "s" : ""}`;
  document.getElementById("mod-bk-total").textContent = formatRupees(nights * room.price);
}

function saveModifiedBooking() {
  const b = DB.bookings.find(bk => bk.id === APP.modifyingBookingId);
  if (!b) return;
  const room = DB.rooms.find(r => r.id === b.roomId);
  const cin = document.getElementById("mod-bk-checkin").value;
  const cout = document.getElementById("mod-bk-checkout").value;
  const adults = parseInt(document.getElementById("mod-bk-adults").value, 10) || 1;
  const children = parseInt(document.getElementById("mod-bk-children").value, 10) || 0;
  const specialReq = document.getElementById("mod-bk-special").value.trim();

  if (!cin || !cout || cin >= cout) {
    showAlert("mod-bk-alert", "Check-out date must be after check-in date.", "danger");
    return;
  }
  if (room && adults + children > room.capacity) {
    showAlert("mod-bk-alert", `This room accommodates at most ${room.capacity} guest(s).`, "danger");
    return;
  }
  const conflict = hasBookingConflict(b.roomId, cin, cout, b.id);
  if (conflict) {
    showAlert("mod-bk-alert", `Selected dates overlap with another reservation (${fmtDate(conflict.checkIn)} – ${fmtDate(conflict.checkOut)}).`, "danger");
    return;
  }

  const nights = nightsBetween(cin, cout);
  Object.assign(b, { checkIn: cin, checkOut: cout, nights, adults, children, specialReq });
  const py = DB.payments.find(p => p.bookingId === b.id);
  if (py && room) {
    py.amount = nights * room.price;
  }

  saveDB();
  bootstrap.Modal.getInstance(document.getElementById("modifyBookingModal")).hide();
  renderMyBookings();
  showAlert("cust-bookings-alert", `Booking #${b.id} has been updated.`, "success");
}

function cancelCustomerBooking(bookingId) {
  const b = DB.bookings.find(bk => bk.id === bookingId);
  if (!b) return;
  showDeleteConfirm(`Cancel Booking #${bookingId}? This action cannot be undone.`, () => {
    b.status = "cancelled";
    const room = DB.rooms.find(r => r.id === b.roomId);
    if (room) room.available = true;
    saveDB();
    renderMyBookings();
    showAlert("cust-bookings-alert", `Booking #${bookingId} has been cancelled.`, "warning");
  });
}

function populateCustomerProfileForm(guest) {
  if (!guest) return;
  document.getElementById("cp-firstname").value = guest.firstName || "";
  document.getElementById("cp-lastname").value = guest.lastName || "";
  document.getElementById("cp-email").value = guest.email || "";
  document.getElementById("cp-phone").value = guest.phone || "";
  document.getElementById("cp-dob").value = guest.dob || "";
  document.getElementById("cp-address").value = guest.address || "";
  document.getElementById("cp-idtype").value = guest.idType || "Aadhaar Card";
  document.getElementById("cp-idnumber").value = guest.idNumber || "";
  document.getElementById("cp-newpassword").value = "";
}

function saveCustomerProfile(e) {
  e.preventDefault();
  if (!APP.user || APP.user.role !== "customer") return;
  const guest = DB.guests.find(g => g.id === APP.user.guestId);
  if (!guest) return;

  const firstName = document.getElementById("cp-firstname").value.trim();
  const lastName = document.getElementById("cp-lastname").value.trim();
  const email = document.getElementById("cp-email").value.trim();
  const phone = document.getElementById("cp-phone").value.trim();
  const dob = document.getElementById("cp-dob").value;
  const address = document.getElementById("cp-address").value.trim();
  const idType = document.getElementById("cp-idtype").value;
  const idNumber = document.getElementById("cp-idnumber").value.trim();
  const newPwd = document.getElementById("cp-newpassword").value;

  if (newPwd && newPwd.length < 6) {
    showAlert("cust-profile-alert", "New password must be at least 6 characters.", "danger");
    return;
  }

  Object.assign(guest, { firstName, lastName, email, phone, dob, address, idType, idNumber });
  APP.user.name = `${firstName} ${lastName}`;
  APP.user.email = email;
  if (newPwd) APP.user.password = newPwd;

  const userInDb = DB.users.find(u => u.username === APP.user.username && u.role === "customer");
  if (userInDb) {
    Object.assign(userInDb, { name: APP.user.name, email: APP.user.email, password: APP.user.password });
  }

  saveDB();
  saveSession();
  updateTopNav();
  document.getElementById("cp-newpassword").value = "";
  showAlert("cust-profile-alert", "Your profile has been updated.", "success");
}

// ══════════════════════════════════════════
// INITIALIZATION
// ══════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  loadDB();
  loadSession();
  updateTopNav();
  navigate("home");
});
