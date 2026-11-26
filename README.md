# ☕ CampusCafe – Student Order Portal

A simple, responsive, and user-friendly café ordering web application designed for students. CampusCafe allows users to explore café menu items, search and filter products, manage their shopping cart, apply promotional discounts, and place orders through an easy checkout process.

## 🚀 Features

- **Interactive Menu:** Browse café items with attractive styling and SVG icons.
- **Category Filtering:** Filter menu items by All, Drinks, and Snacks.
- **Live Search:** Search menu items instantly along with category filters.
- **Shopping Cart:** Add products and automatically increase quantities for repeated items.
- **Quantity Management:** Increase, decrease, and remove cart items.
- **Cart Badge:** Displays the total number of items in the cart.
- **Automatic Calculation:** Calculates subtotal based on item prices and quantities.
- **Checkout System:** Displays GST and the final payable amount.
- **Promo Code:** Apply `STUDENT15` to receive a 15% discount on orders of ₹150 or above.
- **Form Validation:** Validates cart details, full name, and roll number before checkout.
- **Order Confirmation:** Generates a unique Order ID after successful order placement.
- **Cart Persistence:** Uses browser localStorage to maintain cart data between pages.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality and interactions |
| localStorage | Cart data persistence |
| SVG | Icons and background graphics |

## 📂 Project Structure

```text
CampusCafe-Debug-Task/
│
├── index.html
├── pages/
│   └── checkout.html
│
├── scripts/
│   ├── menuData.js
│   ├── app.js
│   └── checkout.js
│
├── styles/
│   ├── main.css
│   └── theme.css
│
├── assets/
│   ├── bg-pattern.svg
│   └── icons/
│       ├── coffee.svg
│       ├── sandwich.svg
│       ├── muffin.svg
│       └── juice.svg
│
├── .vscode/
├── README.md
└── CORRECTION_REPORT.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally:

1. Clone the repository:

   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   ```

2. Open the project folder in Visual Studio Code.

3. Install the **Live Server** extension.

4. Open `index.html`.

5. Right-click and select **Open with Live Server** or click **Go Live**.

6. Explore the menu, add items to your cart, and proceed to checkout.

**Note:** No additional dependencies, npm installation, or build configuration are required.

## 🎟️ Promo Code Details

Use the following promotional code during checkout:

| Promo Code | Discount | Minimum Order |
|---|---:|---:|
| STUDENT15 | 15% OFF | ₹150 |

- The promo code is case-insensitive.
- Orders below ₹150 are not eligible.
- Invalid promo codes display an error message.
- The discount is applied only when the eligibility conditions are satisfied.

## 🧪 Testing

The application was verified using **32 automated checks**, with all checks passing.

Testing covered:

- Project file paths and assets
- Menu rendering and item display
- Add-to-cart functionality
- Cart quantity management
- Menu search and category filtering
- Cart persistence
- Checkout calculations and GST
- Promo code validation
- Order form validation
- Order confirmation and ID generation
- Cart clearing after successful checkout

## 🐛 Bug Fixes and Improvements

The following issues were identified and corrected:

- Fixed incorrect CSS, JavaScript, and asset paths.
- Corrected checkout page navigation.
- Fixed JavaScript loading order and menu rendering.
- Corrected numeric prices and subtotal calculations.
- Enabled all Add to Cart buttons.
- Improved cart persistence using localStorage.
- Fixed Grand Total calculation and display.
- Implemented menu filtering and live search.
- Added quantity adjustment and item removal.
- Implemented promotional discount validation.
- Added checkout form validation and order confirmation.

## 📄 Documentation

For detailed information about the identified issues, corrections, and improvements, refer to:

**[CORRECTION_REPORT.md](CORRECTION_REPORT.md)**

## 🔮 Future Enhancements

- User registration and login.
- Online payment integration.
- Order history and tracking.
- Admin dashboard for menu management.
- Database integration.
- Order status notifications.

## 👩‍💻 Author

**Patan Hashmi**

Computer Science Student | Full-Stack Developer Aspirant

---

⭐ If you find this project useful, consider giving the repository a star!
