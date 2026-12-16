const baseUrl = "https://services.odata.org/V4/Northwind/Northwind.svc/";

async function fetchAllProducts() {
    let nextUrl = new URL("Products", baseUrl);

    nextUrl.searchParams.set("$expand", "Category,Supplier");

    const allProducts = [];

    while (nextUrl) {
        const response = await fetch(nextUrl, {
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(20000)
        });

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status} ${response.statusText}`
            );
        }

        const data = await response.json();

        for (const product of data.value) {
            const { SupplierID, CategoryID, Category, Supplier, ...rest } = product;
            allProducts.push({
                ...rest,
                Category: { CategoryID, CategoryName: Category?.CategoryName },
                Supplier: { SupplierID, CompanyName: Supplier?.CompanyName }
            });
        }

        const nextLink = data["@odata.nextLink"];

        nextUrl = nextLink
            ? new URL(nextLink, baseUrl)
            : null;
    }

    return allProducts;
}

const resultedArrOfProducts = await fetchAllProducts();
console.log(resultedArrOfProducts)