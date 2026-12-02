
let products = JSON.parse(localStorage.getItem("products")) || [
    {id: 1, name: "Wireless Headphones", category: "Electronics", price: 1499, quantity: 15},
    {id: 2, name: "Cotton T-Shirt", category: "Clothing", price: 599, quantity: 4},
    {id: 3, name: "Coffee Beans", category: "Food", price: 350, quantity: 20},
    {id: 4, name: "Water Bottle", category: "Others", price: 250, quantity: 0}
];

let editId = null;

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
}

function getStatus(quantity) {
    if (quantity === 0) return "Out of Stock";
    if (quantity <= 5) return "Low Stock";
    return "In Stock";
}

function getStatusClass(quantity) {
    if (quantity === 0) return "out-stock";
    if (quantity <= 5) return "low-stock";
    return "in-stock";
}

// DASHBOARD

function updateDashboard() {
    let total = products.length;
    let stock = products.reduce((sum, p) => sum + p.quantity, 0);
    let value = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
    let low = products.filter(p => p.quantity <= 5).length;

    if (!document.getElementById("totalProducts")) return;

    document.getElementById("totalProducts").innerText = total;
    document.getElementById("totalStock").innerText = stock;
    document.getElementById("stockValue").innerText =
        "₹" + value.toLocaleString("en-IN");
    document.getElementById("lowStock").innerText = low;

    let table = document.getElementById("dashboardTable");

    table.innerHTML = products.slice(-5).reverse().map(p => `
        <tr>
            <td>${escapeHTML(p.name)}</td>
            <td>${escapeHTML(p.category)}</td>
            <td>₹${p.price}</td>
            <td>${p.quantity}</td>
            <td><span class="status ${getStatusClass(p.quantity)}">
                ${getStatus(p.quantity)}
            </span></td>
        </tr>
    `).join("");
}

// INVENTORY

function displayProducts() {
    let table = document.getElementById("inventoryTable");
    if (!table) return;

    let search = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "all" || p.category === category)
    );

    table.innerHTML = filtered.map(p => `
        <tr>
            <td>${escapeHTML(p.name)}</td>
            <td>${escapeHTML(p.category)}</td>
            <td>₹${p.price}</td>
            <td>${p.quantity}</td>
            <td><span class="status ${getStatusClass(p.quantity)}">
                ${getStatus(p.quantity)}
            </span></td>
            <td>
                <button class="edit-btn" onclick="editProduct(${p.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        </tr>
    `).join("");

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="6">No products found.</td></tr>`;
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function showForm() {
    document.getElementById("productForm").style.display = "block";
}

function hideForm() {
    document.getElementById("productForm").style.display = "none";
    editId = null;
    document.getElementById("formTitle").innerText = "Add New Product";
    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productQuantity").value = "";
}

function saveProduct() {
    let name = document.getElementById("productName").value.trim();
    let category = document.getElementById("productCategory").value;
    let price = Number(document.getElementById("productPrice").value);
    let quantity = Number(document.getElementById("productQuantity").value);

    if (!name || document.getElementById("productPrice").value === "" ||
        document.getElementById("productQuantity").value === "" ||
        !Number.isFinite(price) || !Number.isFinite(quantity) ||
        price < 0 || quantity < 0 ||
        !Number.isInteger(quantity)) {
        alert("Please enter valid product details.");
        return;
    }

    if (editId !== null) {
        let product = products.find(p => p.id === editId);
        product.name = name;
        product.category = category;
        product.price = price;
        product.quantity = quantity;
    } else {
        products.push({
            id: Date.now(),
            name,
            category,
            price,
            quantity
        });
    }

    saveData();
    hideForm();
    displayProducts();
}

function editProduct(id) {
    let p = products.find(item => item.id === id);

    editId = id;
    showForm();

    document.getElementById("formTitle").innerText = "Edit Product";
    document.getElementById("productName").value = p.name;
    document.getElementById("productCategory").value = p.category;
    document.getElementById("productPrice").value = p.price;
    document.getElementById("productQuantity").value = p.quantity;
}

function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        products = products.filter(p => p.id !== id);
        saveData();
        displayProducts();
    }
}

updateDashboard();
displayProducts();
