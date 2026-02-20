// DOM Elements
const form = document.getElementById('transactionForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const transactionsList = document.getElementById('transactionsList');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearAllBtn = document.getElementById('clearAll');
const exportBtn = document.getElementById('exportData');
const importBtn = document.getElementById('importData');
const fileInput = document.getElementById('fileInput');
const themeToggle = document.getElementById('themeToggle');

// State
let transactions = [];
let currentFilter = 'all';

// Initialize
loadTransactions();
loadTheme();

// Event Listeners
form.addEventListener('submit', addTransaction);
clearAllBtn.addEventListener('click', clearAllTransactions);
exportBtn.addEventListener('click', exportTransactions);
importBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', importTransactions);
themeToggle.addEventListener('click', toggleTheme);

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        displayTransactions();
    });
});

// Add Transaction
function addTransaction(e) {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = document.querySelector('input[name="type"]:checked').value;
    
    if (!description || !amount) return;
    
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        date: new Date().toISOString()
    };
    
    transactions.unshift(transaction);
    saveTransactions();
    displayTransactions();
    updateSummary();
    
    form.reset();
    descriptionInput.focus();
}

// Delete Transaction
function deleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        transactions = transactions.filter(t => t.id !== id);
        saveTransactions();
        displayTransactions();
        updateSummary();
    }
}

// Display Transactions
function displayTransactions() {
    let filteredTransactions = transactions;
    
    if (currentFilter !== 'all') {
        filteredTransactions = transactions.filter(t => t.type === currentFilter);
    }
    
    if (filteredTransactions.length === 0) {
        transactionsList.innerHTML = `
            <div class="empty-state">
                <p>No ${currentFilter === 'all' ? '' : currentFilter} transactions found.</p>
            </div>
        `;
        return;
    }
    
    transactionsList.innerHTML = filteredTransactions.map(transaction => `
        <div class="transaction-item ${transaction.type}">
            <div class="transaction-info">
                <div class="transaction-desc">${transaction.description}</div>
                <div class="transaction-date">${formatDate(transaction.date)}</div>
            </div>
            <div class="transaction-amount">
                ${transaction.type === 'income' ? '+' : '-'}₹${transaction.amount.toFixed(2)}
            </div>
            <button class="btn-delete" onclick="deleteTransaction(${transaction.id})">🗑️</button>
        </div>
    `).join('');
}

// Update Summary
function updateSummary() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expense;
    
    totalIncomeEl.textContent = `₹${income.toFixed(2)}`;
    totalExpenseEl.textContent = `₹${expense.toFixed(2)}`;
    balanceEl.textContent = `₹${balance.toFixed(2)}`;
    
    // Change balance color based on value
    if (balance >= 0) {
        balanceEl.style.color = 'var(--success)';
    } else {
        balanceEl.style.color = 'var(--danger)';
    }
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-IN', options);
}

// LocalStorage Functions
function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function loadTransactions() {
    const stored = localStorage.getItem('transactions');
    if (stored) {
        transactions = JSON.parse(stored);
        displayTransactions();
        updateSummary();
    }
}

// Clear All Transactions
function clearAllTransactions() {
    if (confirm('Are you sure you want to delete all transactions? This cannot be undone.')) {
        transactions = [];
        saveTransactions();
        displayTransactions();
        updateSummary();
    }
}

// Export Transactions
function exportTransactions() {
    if (transactions.length === 0) {
        alert('No transactions to export!');
        return;
    }
    
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expense-tracker-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

// Import Transactions
function importTransactions(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const imported = JSON.parse(event.target.result);
            if (Array.isArray(imported)) {
                if (confirm('This will replace all existing transactions. Continue?')) {
                    transactions = imported;
                    saveTransactions();
                    displayTransactions();
                    updateSummary();
                    alert('Transactions imported successfully!');
                }
            } else {
                alert('Invalid file format!');
            }
        } catch (error) {
            alert('Error reading file!');
        }
    };
    reader.readAsText(file);
    fileInput.value = '';
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }
}
