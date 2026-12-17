export class Product {
  constructor(data = {}) {
    this.id = data?.ProductID ?? null;
    this.name = data?.ProductName ?? "";
    this.category = data?.Category?.CategoryName ?? "";
    this.supplier = data?.Supplier?.CompanyName ?? "";
    this.price = Product.toNumber(data?.UnitPrice);
    this.unitsInStock = Product.toNumber(data?.UnitsInStock);
    this.reorderLevel = Product.toNumber(data?.ReorderLevel);
    this.discontinued = data?.Discontinued === true;
  }

  static toNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }

  needsReorder() {
    return this.discontinued === false && this.unitsInStock <= this.reorderLevel;
  }

  get stockValue() {
    return this.unitsInStock * this.price;
  }
}
