-- 1. Product names and prices of available products costing more than 20,
-- ordered from highest to lowest price.
SELECT ProductName, UnitPrice
FROM Products
WHERE Discontinued = 0 AND UnitPrice > 20
ORDER BY UnitPrice DESC;

-- 2. Product names and category names for all products in the Seafood category.
SELECT ProductName, CategoryName
FROM Products as p
INNER JOIN Categories as c
ON p.CategoryId = c.CategoryId
WHERE c.CategoryName = 'Seafood';

-- 3. Product names, category names, supplier names, and supplier countries
-- for products that need to be reordered according to the specified rule.
SELECT ProductName, CategoryName, CompanyName, Country
FROM Products as p
INNER JOIN Categories as c
    ON p.CategoryId = c.CategoryId
INNER JOIN Suppliers as s
    ON p.SupplierId = s.SupplierId
WHERE p.Discontinued = 0 AND p.UnitsInStock <= p.ReorderLevel;
