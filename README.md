# Warehouse Stock Monitor

## Overview

Warehouse Stock Monitor is a small browser-based application for viewing product inventory data from the Northwind OData service. It loads product, category, and supplier information, displays it in a table, and helps identify products that may need to be reordered.

Live Demo: https://yanmarynets.github.io/warehouse-stock-monitor/

The project is implemented with plain HTML, CSS, and JavaScript (ES modules), without frameworks or build tools.

Development time: Approximately 7 hours.

## Features

- **Product data loading:** Fetches product records from the Northwind OData V4 API, including related category and supplier names.
- **Pagination handling:** Requests all product pages by following `@odata.nextLink` until no next page remains.
- **Product table:** Displays name, category, supplier, price, stock, and reorder status for each product.
- **Category filtering:** Filters the visible products by category.
- **Name search:** Filters products by name using case-insensitive text matching.
- **Sorting:** Sorts visible products by price or stock, in ascending or descending order.
- **Low-stock detection:** Marks a product as "Needs reorder" when it is not discontinued and `UnitsInStock <= ReorderLevel`.
- **Stock value calculation:** Calculates each product's stock value (`unitsInStock * price`) and shows the total stock value for the currently visible products with two decimal places.
- **Summary statistics:** Shows the number of visible products, how many need reorder, and the total stock value.
- **Loading and error states:** Shows a loading message while data is being fetched and a clear error message if the request fails.
- **Responsive layout:** Includes a mobile-friendly layout with responsive controls/summary cards and a horizontally scrollable table on smaller screens.

## Technologies Used

- **HTML5** — page structure and UI markup
- **CSS3** — styling and responsive layout
- **JavaScript (ES modules)** — application logic and DOM rendering
- **Fetch API** — HTTP requests to the OData service
- **Northwind OData V4 API** — product data source

No external JavaScript libraries, frameworks, or build tools are used.

## Project Structure

```text
.
├── index.html          # Main HTML page and UI structure
├── styles.css          # Application styles and responsive layout
├── main.js             # App entry point: state, rendering, events, initialization
├── product.js          # Product class (data mapping, reorder rule, stock value)
├── fetchProducts.js    # Fetches all products from the OData API with pagination
├── sql/queries.sql     # SQL queries for the assignment
├── AI_NOTES.md         # Notes about AI usage for the assignment
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser (with ES module support)
- Python 3 (optional, for running a simple local static server)

### Run locally

Because the app uses JavaScript ES modules, run it through a local HTTP server instead of opening `index.html` directly.

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   cd <your-repository-folder>
   ```

2. Start a local static server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open the app in your browser:

   ```text
   http://localhost:8000
   ```

## How It Works

1. `main.js` initializes the app, wires up UI event listeners, and shows a loading message.
2. `fetchProducts.js` requests products from the Northwind OData endpoint with `Category` and `Supplier` expanded.
3. The fetch logic reads each response page, collects products, and follows `@odata.nextLink` until all pages are loaded.
4. Each raw product record is converted into a `Product` instance (`product.js`).
5. `main.js` renders category options, applies the current filter/search/sort settings, and displays the visible products in the table.
6. The summary section is recalculated from the same visible products, using `Product.needsReorder()` and `Product.stockValue`.
7. If loading fails, the app logs the error to the console and shows a user-friendly error message in the UI.

## Data Source

This project uses the public Northwind OData V4 service:

- Service root: `https://services.odata.org/V4/Northwind/Northwind.svc/`
- Products endpoint used by the app: `https://services.odata.org/V4/Northwind/Northwind.svc/Products?$expand=Category,Supplier`

The service is read-only and does not require authentication.
