function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

export class Product {
  constructor(data = {}) {
    this.id = data?.ProductID ?? null;
    this.name = data?.ProductName ?? "";
    this.category = data?.Category?.CategoryName ?? "";
    this.supplier = data?.Supplier?.CompanyName ?? "";
    this.price = toNumber(data?.UnitPrice);
    this.unitsInStock = toNumber(data?.UnitsInStock);
    this.reorderLevel = toNumber(data?.ReorderLevel);
    this.discontinued = data?.Discontinued === true;
  }

  needsReorder() {
    return this.discontinued === false && this.unitsInStock <= this.reorderLevel;
  }

  get stockValue() {
    return this.unitsInStock * this.price;
  }
}
