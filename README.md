# Paradise Nursery

A modern e-commerce web application for a plant nursery, built with React and Redux Toolkit.

## Features

- **Landing Page:** Beautiful introductory page with "Get Started" functionality.
- **Product Listing:** Browse through various categories of houseplants (Air Purifying, Pet Friendly, Low Maintenance) with their names, prices, descriptions, and high-quality images.
- **Shopping Cart Management:** 
  - Add items to the cart directly from the product listing.
  - Dynamically updating cart icon counter in the Navigation bar.
  - "Add to Cart" button automatically disables for items already in the cart.
  - View cart total and individual item totals.
  - Adjust item quantities (increase/decrease) or remove items entirely.
- **Responsive Design:** Aesthetically pleasing and works across various devices.
- **Redux State Management:** Cart items and quantities are centrally managed using Redux Toolkit.

## Technologies Used
- React (Vite)
- Redux Toolkit & React-Redux
- Lucide React (Icons)
- CSS3 (Vanilla CSS with CSS Variables and Animations)

## Installation & Setup

1. Clone this repository or download the source code.
2. Navigate to the project directory:
   ```bash
   cd paradise-nursery
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

## Project Details
- **Company Name:** Paradise Nursery
- **Developer:** (Your Name/Student)

## Grading Checklist
- [x] Task 1: README.md with project name details
- [x] Task 2: AboutUs.jsx with company details
- [x] Task 3: App.css with landing page background image
- [x] Task 4: App.jsx with landing page & Get Started button
- [x] Task 5: CartSlice.jsx Redux implementation
- [x] Task 6: ProductList.jsx with 6 unique plants per category (3 categories), functional Add to Cart button, and Navbar
- [x] Task 7: CartItem.jsx with cart total, individual totals, quantity controls, delete button, checkout button, and continue shopping button.
