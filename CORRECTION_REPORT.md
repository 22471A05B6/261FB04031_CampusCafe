# CampusCafe — Step-by-Step Correction Report

## How to run in VS Code
1. `File → Open Folder…` and choose `CampusCafe-Debug-Task`.
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` → **Open with Live Server**.
   (Opening `index.html` by double-click also works.)

---

## Part 1 — Folder structure, resource links & existing bugs

| # | File | Bug found | Fix applied |
|---|------|-----------|-------------|
| 1 | `index.html` | CSS link `css/main.css` — folder is `styles/` | → `styles/main.css` |
| 2 | `index.html` | CSS link `styles/them.css` — typo | → `styles/theme.css` |
| 3 | `index.html` | Script `js/menuData.js` — folder is `scripts/` | → `scripts/menuData.js` |
| 4 | `index.html` | Script order: `app.js` loaded **before** `menuData.js`, so `MENU_ITEMS` was undefined | `menuData.js` now loads first, then `app.js` |
| 5 | `pages/checkout.html` | `styles/main.css`, `styles/theme.css`, `scripts/checkout.js` are relative to `pages/`, so they didn't resolve | → `../styles/…`, `../scripts/checkout.js` |
| 6 | `pages/checkout.html` | "Back to Menu" link `index.html` pointed inside `pages/` | → `../index.html` |
| 7 | `styles/theme.css` | `url("assets/bg-pattern.svg")` is resolved relative to the CSS file, not the HTML page | → `url("../assets/bg-pattern.svg")` |
| 8 | `scripts/menuData.js` | Coffee image `images/coffee-cup.svg` (no such folder/file) | → `assets/icons/coffee.svg` |
| 9 | `scripts/menuData.js` | Sandwich image `sandwhich.svg` (typo) | → `assets/icons/sandwich.svg` |
| 10 | `scripts/menuData.js` | Muffin image `assets/muffin.svg` (missing `icons/`) | → `assets/icons/muffin.svg` |
| 11 | `scripts/menuData.js` | Juice image `fresh-juice.svg` (wrong name) | → `assets/icons/juice.svg` |
| 12 | `scripts/menuData.js` | Prices were **strings** (`"120"`), causing `0 + "120"` → `"0120"` concatenation | Prices are now numbers |
| 13 | `scripts/app.js` | Only the **first** "Add to Cart" button got a listener (`querySelector`) | One delegated click listener on `#menu-grid` handles all buttons, even after re-render |
| 14 | `scripts/app.js` | Subtotal summed `item.price` only (ignored qty) and used string math | `reduce` with `Number(price) * qty` |
| 15 | `scripts/app.js` / `checkout.js` | Cart saved under key `campus_cart` but checkout read `cartItems`, so the cart never appeared | Both files use the same `CART_KEY = "campus_cart"` |
| 16 | `scripts/checkout.js` | Grand total looked up `#total-amount`, but the HTML id is `grand-total` (→ `null`, script crashed) | → `grand-total` |
| 17 | `scripts/checkout.js` | `const cart` could not be reset after ordering | Changed to `let cart` and wrapped `JSON.parse` in try/catch |

## Part 2 — Missing logic added

| # | Feature | Implementation |
|---|---------|----------------|
| 18 | Category filter | `All / Drinks / Snacks` buttons set `activeCategory`; the clicked button gets `.active` |
| 19 | Live search | `input` event on `#search-input`; case-insensitive name match, **combined** with the active category; "no items match" message when empty |
| 20 | Quantity merge | `addToCart` increments `qty` if the item already exists instead of pushing a duplicate row |
| 21 | `+` / `−` buttons | Each cart row has quantity controls (delegated listener); qty reaching `0` removes the item |
| 22 | Cart badge | `Cart: X items` now shows the **total quantity**, not the row count |
| 23 | Empty-cart guard | "Proceed to Checkout" is blocked with a message in `#cart-msg` when the cart is empty |
| 24 | `STUDENT15` promo | Valid only if subtotal ≥ ₹150 → discount = 15 % of subtotal. Invalid code or subtotal < ₹150 → error message **and discount reset to 0** |
| 25 | Order validation | Blocks empty cart, empty Full Name, or empty Roll Number (with messages) |
| 26 | Order confirmation | Generates an Order ID (`CC-xxxxxxxx`), shows a green success message, clears `localStorage` cart, resets discount/form/summary |

## Verification performed
- Every `href`/`src` in both HTML files and every menu image path was checked to exist on disk — **0 missing**.
- Simulated in a headless DOM: all 4 cards render; adding same item merges rows; `+/−` works; subtotal numeric (e.g. 325); filter → 2 snacks; search "muff" → 1 item; checkout reads saved cart (₹205 subtotal, ₹215.25 grand total); invalid code rejected; `STUDENT15` gives ₹30.75 off → ₹184.50; missing name/roll rejected; valid order confirmed and cart cleared.

## Design note
GST (5 %) is calculated on the **full subtotal** (as in the original starter code) and the promo discount is subtracted from the total, as described in the task ("15 % off the subtotal").

## Reflection answer
A single file pasted into a chat window hides the **relationships between files**. Most of these bugs are cross-file: a CSS `url()` that resolves relative to the stylesheet, a `localStorage` key that differs between `app.js` and `checkout.js`, an element id in `checkout.html` that `checkout.js` looks up wrongly, and a script-loading order across HTML/JS. A chat tool can only guess at the folder tree, the real file names and the other files' contents. Workspace-aware tools like GitHub Copilot or Antigravity can read the whole project, search for references, see the actual directory layout, and apply and re-check edits across files, so they locate and fix such bugs accurately.
