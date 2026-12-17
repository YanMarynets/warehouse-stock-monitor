--1st query
SELECT ProductName, UnitPrice
FROM Products
WHERE Discontinued = 0 AND UnitPrice > 20
ORDER BY UnitPrice DESC;

--2nd query
SELECT ProductName, CategoryName
FROM Products as p
INNER JOIN Categories as c
ON p.CategoryId = c.CategoryId
WHERE c.CategoryName = 'Seafood';

--3rd query;
SELECT ProductName, CategoryName, CompanyName, Country
FROM Products as p
INNER JOIN Categories as c
    ON p.CategoryId = c.CategoryId
INNER JOIN Suppliers as s
    ON p.SupplierId = s.SupplierId
WHERE p.Discontinued = 0 AND p.UnitsInStock <= p.ReorderLevel;
