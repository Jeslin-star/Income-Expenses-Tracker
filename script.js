
"use strict";

/* =========================================
   FINANCEFLOW - APPLICATION CONFIGURATION
========================================= */

const STORAGE_KEY = "financeFlowTransactions";
const THEME_KEY = "financeFlowTheme";

const CATEGORIES = [
    "Salary",
    "Education",
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Health",
    "Entertainment",
    "Business",
    "Other"
];

/* =========================================
   DOM ELEMENTS
========================================= */

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const transactionIdInput = document.getElementById("transactionId");

const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEdit");
const errorMessage = document.getElementById("errorMessage");

const totalIncomeElement = document.getElementById("totalIncome");
const totalExpensesElement = document.getElementById("totalExpenses");
const balanceElement = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");
const transactionCount = document.getElementById("transactionCount");

const searchInput = document.getElementById("searchTransaction");
const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");

const exportButton = document.getElementById("exportBtn");
const themeToggle = document.getElementById("themeToggle");
const currentDateElement = document.getElementById("currentDate");

/* =========================================
   APPLICATION DATA
========================================= */

let transactions = loadTransactions();

/* =========================================
   DATE AND CURRENCY UTILITIES
========================================= */

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

function getLocalDateString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateString) {
    const parts = dateString.split("-");

    if (parts.length !== 3) {
        return dateString;
    }

    return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function formatCSVDate(dateString) {
    return formatDisplayDate(dateString);
}

function updateCurrentDate() {
    currentDateElement.textContent = new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(new Date());
}

/* =========================================
   ID GENERATION
========================================= */

function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
        return window.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/* =========================================
   LOCAL STORAGE
========================================= */

function loadTransactions() {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);

        if (!storedData) {
            return [];
        }

        const parsedData = JSON.parse(storedData);

        if (!Array.isArray(parsedData)) {
            return [];
        }

        return parsedData.filter(item => {
            return (
                item &&
                typeof item.id === "string" &&
                typeof item.description === "string" &&
                item.description.trim().length > 0 &&
                typeof item.amount === "number" &&
                Number.isFinite(item.amount) &&
                item.amount > 0 &&
                ["income", "expense"].includes(item.type) &&
                CATEGORIES.includes(item.category) &&
                typeof item.date === "string" &&
                /^\d{4}-\d{2}-\d{2}$/.test(item.date)
            );
        });

    } catch (error) {
        console.error("Unable to load saved transactions:", error);
        return [];
    }
}

function saveTransactions() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(transactions)
        );

        return true;

    } catch (error) {
        console.error("Unable to save transactions:", error);

        showError(
            "Unable to save your data. Check your browser storage settings."
        );

        return false;
    }
}

/* =========================================
   ERROR HANDLING
========================================= */

function showError(message) {
    errorMessage.textContent = message;
}

function clearError() {
    errorMessage.textContent = "";
}

/* =========================================
   FORM VALIDATION
========================================= */

function validateForm() {
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description) {
        showError("Please enter a transaction description.");
        descriptionInput.focus();
        return null;
    }

    if (description.length > 100) {
        showError("Description must not exceed 100 characters.");
        descriptionInput.focus();
        return null;
    }

    if (
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        amount > 100000000
    ) {
        showError("Enter a valid amount greater than zero.");
        amountInput.focus();
        return null;
    }

    if (!["income", "expense"].includes(type)) {
        showError("Please select a valid transaction type.");
        typeInput.focus();
        return null;
    }

    if (!CATEGORIES.includes(category)) {
        showError("Please select a valid category.");
        categoryInput.focus();
        return null;
    }

    if (
        !date ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(`${date}T00:00:00`)) ||
        new Date(`${date}T00:00:00`).toISOString().slice(0, 10) !== date
    ) {
        showError("Please select a valid transaction date.");
        dateInput.focus();
        return null;
    }

    return {
        description,
        amount: Math.round(amount * 100) / 100,
        type,
        category,
        date
    };
}

/* =========================================
   ADD AND UPDATE TRANSACTIONS
========================================= */

transactionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearError();

    const formData = validateForm();

    if (!formData) {
        return;
    }

    const transactionId = transactionIdInput.value;

    if (transactionId) {
        const index = transactions.findIndex(
            transaction => transaction.id === transactionId
        );

        if (index === -1) {
            showError("The transaction could not be found.");
            resetForm();
            return;
        }

        transactions[index] = {
            ...transactions[index],
            ...formData
        };

    } else {
        const newTransaction = {
            id: generateId(),
            ...formData,
            createdAt: new Date().toISOString()
        };

        transactions.push(newTransaction);
    }

    if (!saveTransactions()) {
        return;
    }

    resetForm();
    updateDashboard();

});

/* =========================================
   RESET FORM
========================================= */

function resetForm() {
    transactionForm.reset();

    transactionIdInput.value = "";
    formTitle.textContent = "Add New Transaction";
    submitButton.textContent = "+ Add Transaction";

    cancelEditButton.hidden = true;

    dateInput.value = getLocalDateString();

    clearError();
}

/* =========================================
   EDIT TRANSACTION
========================================= */

function editTransaction(id) {
    const transaction = transactions.find(
        item => item.id === id
    );

    if (!transaction) {
        return;
    }

    transactionIdInput.value = transaction.id;

    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;
    dateInput.value = transaction.date;

    formTitle.textContent = "Edit Transaction";
    submitButton.textContent = "Save Changes";

    cancelEditButton.hidden = false;

    clearError();

    document.getElementById("add-transaction").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    descriptionInput.focus();
}

/* =========================================
   CANCEL EDITING
========================================= */

cancelEditButton.addEventListener("click", resetForm);

/* =========================================
   DELETE TRANSACTION
========================================= */

function deleteTransaction(id) {
    const transaction = transactions.find(
        item => item.id === id
    );

    if (!transaction) {
        return;
    }

    const confirmed = window.confirm(
        `Delete "${transaction.description}"?`
    );

    if (!confirmed) {
        return;
    }

    transactions = transactions.filter(
        item => item.id !== id
    );

    if (!saveTransactions()) {
        return;
    }

    if (transactionIdInput.value === id) {
        resetForm();
    }

    updateDashboard();
}

/* =========================================
   CALCULATE FINANCIAL SUMMARY
========================================= */

function calculateSummary() {
    const income = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = income - expenses;

    return {
        income,
        expenses,
        balance
    };
}

function updateSummary() {
    const summary = calculateSummary();

    totalIncomeElement.textContent = formatCurrency(summary.income);
    totalExpensesElement.textContent = formatCurrency(summary.expenses);
    balanceElement.textContent = formatCurrency(summary.balance);
}

/* =========================================
   FILTER TRANSACTIONS
========================================= */

function getFilteredTransactions() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedType = filterType.value;
    const selectedCategory = filterCategory.value;

    return transactions.filter(transaction => {

        const matchesSearch =
            transaction.description.toLowerCase().includes(searchTerm) ||
            transaction.category.toLowerCase().includes(searchTerm);

        const matchesType =
            selectedType === "all" ||
            transaction.type === selectedType;

        const matchesCategory =
            selectedCategory === "all" ||
            transaction.category === selectedCategory;

        return matchesSearch && matchesType && matchesCategory;

    }).sort((a, b) => {
        return b.date.localeCompare(a.date) ||
            String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
}

/* =========================================
   CREATE TRANSACTION TABLE ROW
   Uses textContent to avoid interpreting
   user-entered descriptions as HTML.
========================================= */

function createCell(content, className = "") {
    const cell = document.createElement("td");

    if (className) {
        cell.className = className;
    }

    if (content instanceof Node) {
        cell.appendChild(content);
    } else {
        cell.textContent = content;
    }

    return cell;
}

function createTransactionRow(transaction) {
    const row = document.createElement("tr");

    const descriptionCell = createCell(
        transaction.description,
        "description-cell"
    );

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "category-badge";
    categoryBadge.textContent = transaction.category;

    const categoryCell = createCell(categoryBadge);

    const dateCell = createCell(
        formatDisplayDate(transaction.date)
    );

    const typeBadge = document.createElement("span");

    typeBadge.className =
        `type-badge type-${transaction.type}`;

    typeBadge.textContent =
        transaction.type === "income" ? "Income" : "Expense";

    const typeCell = createCell(typeBadge);

    const amountCell = createCell(
        formatCurrency(transaction.amount),
        transaction.type === "income"
            ? "amount-income"
            : "amount-expense"
    );

    const actionContainer = document.createElement("div");
    actionContainer.className = "action-group";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "action-button";
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.id = transaction.id;
    editButton.setAttribute(
        "aria-label",
        `Edit ${transaction.description}`
    );

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "action-button delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = transaction.id;
    deleteButton.setAttribute(
        "aria-label",
        `Delete ${transaction.description}`
    );

    actionContainer.append(editButton, deleteButton);

    const actionCell = createCell(actionContainer);

    row.append(
        descriptionCell,
        categoryCell,
        dateCell,
        typeCell,
        amountCell,
        actionCell
    );

    return row;
}

/* =========================================
   DISPLAY TRANSACTIONS
========================================= */

function renderTransactions() {
    const filteredTransactions = getFilteredTransactions();

    transactionList.replaceChildren();

    const fragment = document.createDocumentFragment();

    filteredTransactions.forEach(transaction => {
        fragment.appendChild(
            createTransactionRow(transaction)
        );
    });

    transactionList.appendChild(fragment);

    emptyMessage.hidden = filteredTransactions.length !== 0;

    transactionCount.textContent =
        `${filteredTransactions.length} transaction${filteredTransactions.length === 1 ? "" : "s"}`;
}

/* =========================================
   TRANSACTION ACTION EVENTS
========================================= */

transactionList.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button || !transactionList.contains(button)) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "edit") {
        editTransaction(id);
    }

    if (action === "delete") {
        deleteTransaction(id);
    }
});

/* =========================================
   FILTER EVENT LISTENERS
========================================= */

searchInput.addEventListener("input", renderTransactions);
filterType.addEventListener("change", renderTransactions);
filterCategory.addEventListener("change", renderTransactions);

/* =========================================
   UPDATE COMPLETE DASHBOARD
========================================= */

function updateDashboard() {
    updateSummary();
    renderTransactions();
}

/* =========================================
   CSV EXPORT UTILITIES
========================================= */

function escapeCSV(value) {
    let text = String(value ?? "");

    // Protect user-entered text from spreadsheet formulas.
    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
}

/* =========================================
   EXPORT TRANSACTIONS TO CSV
========================================= */

function exportToCSV() {
    if (transactions.length === 0) {
        window.alert("No transactions available to export.");
        return;
    }

    const headers = [
        "Description",
        "Amount (INR)",
        "Type",
        "Category",
        "Date"
    ];

    const sortedTransactions = [...transactions].sort(
        (a, b) => b.date.localeCompare(a.date)
    );

    const rows = sortedTransactions.map(transaction => [
        escapeCSV(transaction.description),
        Number(transaction.amount).toFixed(2),
        escapeCSV(transaction.type),
        escapeCSV(transaction.category),
        escapeCSV(formatCSVDate(transaction.date))
    ]);

    const csvContent = [
        headers.map(escapeCSV).join(","),
        ...rows.map(row => row.join(","))
    ].join("\r\n");

    // BOM helps Excel identify UTF-8 CSV files.
    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const downloadUrl = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");
    downloadLink.href = downloadUrl;
    downloadLink.download = "FinanceFlow_Transactions.csv";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
    }, 1000);
}

exportButton.addEventListener("click", exportToCSV);

/* =========================================
   DARK AND LIGHT THEME
========================================= */

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

function initializeTheme() {
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem(THEME_KEY) || "light";
    } catch (error) {
        console.error("Unable to read saved theme:", error);
    }

    applyTheme(savedTheme);
}

themeToggle.addEventListener("click", function () {
    const newTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    try {
        localStorage.setItem(THEME_KEY, newTheme);
    } catch (error) {
        console.error("Unable to save theme:", error);
    }

    applyTheme(newTheme);
});

/* =========================================
   INITIALIZE APPLICATION
========================================= */

function initializeFinanceFlow() {
    dateInput.value = getLocalDateString();

    updateCurrentDate();
    initializeTheme();
    updateDashboard();
    resetForm();

    console.log("FinanceFlow initialized successfully.");
}

initializeFinanceFlow();
