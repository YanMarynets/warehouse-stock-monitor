import { Product } from "./product.js";
import { fetchAllProducts } from "./fetchProducts.js";

const statusMessage = document.getElementById("status-message");
const categoryFilter = document.getElementById("category-filter");
const nameSearch = document.getElementById("name-search");
const sortBy = document.getElementById("sort-by");
const sortDirection = document.getElementById("sort-direction");
const tableBody = document.getElementById("products-table-body");
const summaryCount = document.getElementById("summary-count");
const summaryReorder = document.getElementById("summary-reorder");
const summaryValue = document.getElementById("summary-value");

const state = {
  allProducts: [],
  categoryFilter: "all",
  searchQuery: "",
  sortBy: "none",
  sortDirection: "asc",
};

function setStatus(message, type = "loading") {
  statusMessage.textContent = message;
  statusMessage.className = `status-message status-${type}`;
}

function clearStatus() {
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

function formatMoney(value) {
  return Number(value).toFixed(2);
}

function getVisibleProducts() {
  const query = state.searchQuery.trim().toLowerCase();

  let visibleProducts = state.allProducts.filter((product) => {
    const matchesCategory =
      state.categoryFilter === "all" || product.category === state.categoryFilter;
    const matchesName = product.name.toLowerCase().includes(query);

    return matchesCategory && matchesName;
  });

  if (state.sortBy === "price" || state.sortBy === "stock") {
    const direction = state.sortDirection === "desc" ? -1 : 1;
    const field = state.sortBy === "price" ? "price" : "unitsInStock";

    visibleProducts = [...visibleProducts].sort((a, b) => {
      if (a[field] === b[field]) {
        return a.name.localeCompare(b.name) * direction;
      }
      return (a[field] - b[field]) * direction;
    });
  }

  return visibleProducts;
}

function renderCategoryOptions(products) {
  const categories = [...new Set(products.map((product) => product.category))]
    .filter((category) => category && category.trim() !== "")
    .sort((a, b) => a.localeCompare(b));

  categoryFilter.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All categories";
  categoryFilter.append(allOption);

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  }
}

function createCell(text, className) {
  const cell = document.createElement("td");
  cell.textContent = text;
  if (className) {
    cell.className = className;
  }
  return cell;
}

function renderTable(products) {
  tableBody.innerHTML = "";

  if (products.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.className = "empty-row";
    cell.textContent = "No products match the current filters.";
    row.append(cell);
    tableBody.append(row);
    return;
  }

  for (const product of products) {
    const row = document.createElement("tr");
    const needsReorder = product.needsReorder();

    if (needsReorder) {
      row.classList.add("row-needs-reorder");
    }

    row.append(createCell(product.name));
    row.append(createCell(product.category));
    row.append(createCell(product.supplier));
    row.append(createCell(formatMoney(product.price), "number-cell"));
    row.append(createCell(String(product.unitsInStock), "number-cell"));

    const statusCell = createCell(needsReorder ? "Needs reorder" : "In stock", "status-cell");
    statusCell.classList.add(needsReorder ? "status-badge-reorder" : "status-badge-ok");
    row.append(statusCell);

    tableBody.append(row);
  }
}

function renderSummary(products) {
  const totalCount = products.length;
  const reorderCount = products.filter((product) => product.needsReorder()).length;
  const totalStockValue = products.reduce((sum, product) => sum + product.stockValue, 0);

  summaryCount.textContent = String(totalCount);
  summaryReorder.textContent = String(reorderCount);
  summaryValue.textContent = formatMoney(totalStockValue);
}

function render() {
  const visibleProducts = getVisibleProducts();
  renderTable(visibleProducts);
  renderSummary(visibleProducts);
}

function handleControlsChange() {
  state.categoryFilter = categoryFilter.value;
  state.searchQuery = nameSearch.value;
  state.sortBy = sortBy.value;
  state.sortDirection = sortDirection.value;
  render();
}

function wireControls() {
  categoryFilter.addEventListener("change", handleControlsChange);
  nameSearch.addEventListener("input", handleControlsChange);
  sortBy.addEventListener("change", handleControlsChange);
  sortDirection.addEventListener("change", handleControlsChange);
}

async function init() {
  wireControls();
  setStatus("Loading products...", "loading");

  try {
    const rawProducts = await fetchAllProducts();
    state.allProducts = rawProducts.map((rawProduct) => new Product(rawProduct));

    renderCategoryOptions(state.allProducts);
    render();

    if (state.allProducts.length === 0) {
      setStatus("No products were returned by the service.", "error");
      return;
    }

    clearStatus();
  } catch (error) {
    console.error("Failed to load products:", error);
    state.allProducts = [];
    renderCategoryOptions(state.allProducts);
    render();
    setStatus(
      "Could not load products. Please check your connection and try again.",
      "error"
    );
  }
}

init();
