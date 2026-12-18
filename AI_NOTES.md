# AI Notes

## AI assistants used

- **ChatGPT**  — used for help with OData query syntax, JavaScript implementation questions, code explanations, and reviewing potential issues.

- **OpenCode CLI (Big Pickle)**— used for analyzing the project, comparing the implementation with assignment requirements, generating and modifying code, debugging, and planning development steps.

AI-generated code and suggestions were reviewed and tested. I used AI as a development assistant, while making implementation decisions and checking the resulting behavior myself.

## Key prompts

### Prompt 1

```text
First, carefully inspect the entire project and read the assignment PDF.

Your tasks:

Analyze all existing source files and understand how the application works.

Compare the current implementation with every requirement in the assignment.

Identify:

What is already implemented correctly.

What is partially implemented.

What is missing.

Any bugs, incorrect logic, or potential issues.

Evaluate the code structure, readability, and whether the implementation follows JavaScript best practices.

Create a prioritized, step-by-step plan describing exactly what I should do next.
```

### Prompt 2

```text
Review the current main.js implementation.

Do not modify any files.

Explain the code step by step:

1. Application state.
2. getVisibleProducts().
3. DOM rendering.
4. Summary calculations.
5. Event listeners.
6. Initialization and error handling.

For each section, explain why it is implemented this way and identify any potential bugs.

Keep the explanation beginner-friendly and concise.
```

## AI mistake / suboptimal suggestion

**What happened:** During the OData query discussion, AI suggested a request with a long \$select list for product fields and \$expand for related entities:

```text
https://services.odata.org/V4/Northwind/Northwind.svc/Products?$select=ProductID,ProductName,SupplierID,CategoryID,UnitPrice,UnitsInStock,UnitsOnOrder,ReorderLevel,Discontinued&$expand=Category($select=CategoryName),Supplier($select=CompanyName)
```

**Is this a valid mistake to report?** Yes. It is not a "wrong/broken" query (it would work), but it is a valid example of a **suboptimal AI suggestion**: it was unnecessarily complex for this task. It manually listed almost every product field (including `UnitsOnOrder`, which this app does not use) and added extra query syntax that was not required. The assignment only required loading products together with category and supplier names.

**How I noticed it:** When I saw such a long query, it immediately caught my eye. I then compared it with the actual fields used in my code and the assignment requirements.

**How I fixed it:** I used a simpler request in `fetchProducts.js` with `$expand=Category,Supplier` and then normalized the response in JavaScript. This kept the solution easier to read while still loading all required data.

## What I did and verified without AI

- Implemented the `Product` class and checked that `needsReorder()` matches the assignment rule (`Discontinued = false` and `UnitsInStock <= ReorderLevel`).
- Verified that `stockValue` uses `UnitPrice * UnitsInStock` and that the summary displays the total with two decimal places.
- Checked the visible-row logic manually: filtering, case-insensitive search, sorting, and summary all use the same filtered product list.
- Tested the loading/error UI flow and added safe handling for missing/unexpected data shapes in the code.
- Reviewed the app behavior against the assignment requirements (required table columns, reorder highlighting, and 375px layout).