// ============================================================
// BIG WAVES — SITE CONFIG
// Edit this file to change images, brand colors, and copy.
// ============================================================

const SITE_CONFIG = {
  brand: {
    name: "BIG WAVES",
    tagline: "Delivery",
    supportPhone: "+237 653 70 49 19",
    supportEmail: "support@bigwaves.cm",
    officeAddress: "Douala, Cameroon",
    // Nav colors used across pages
    navBg: "#0f172a",        // brandNavy
    navText: "#e5e7eb",      // gray-200
    navActive: "#ffffff",
    accent: "#0ea5e9"        // brandTeal
  },

  images: {
    logo: "./images/logo.jpg",
    // Booking page (index.html) sidebar
    bookingHero: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    // About page
    aboutTeam: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    // Tracking page placeholder (driver avatar fallback)
    driverPlaceholder: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    // Contact page — not used by default but ready if you add a hero
    contactHero: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  }
};

// Tiny helper so pages can use SITE_CONFIG anywhere
window.SITE_CONFIG = SITE_CONFIG;