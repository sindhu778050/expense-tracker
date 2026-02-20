# Expense Tracker App 💰

A professional, responsive expense tracking application built with HTML, CSS, and JavaScript that helps users manage their income and expenses with persistent data storage.

## Features ✨

### Core Features
- ✅ **Add Transactions** - Add income or expense with description and amount
- 📊 **Summary Dashboard** - View total income, expenses, and balance at a glance
- 📝 **Transaction History** - Complete list of all transactions with timestamps
- 🗑️ **Delete Transactions** - Remove individual transactions
- 💾 **Persistent Storage** - Data saved in localStorage (survives page reload)
- 🔍 **Filter Transactions** - Filter by All, Income, or Expense
- 🌓 **Dark/Light Mode** - Toggle between themes
- 📥 **Export Data** - Download transactions as JSON file
- 📤 **Import Data** - Upload and restore transactions from JSON
- 🗑️ **Clear All** - Delete all transactions at once

### User Interface
- Clean, modern, professional design
- Responsive layout (desktop, tablet, mobile)
- Smooth animations for adding/deleting transactions
- Color-coded transactions (green for income, red for expense)
- Real-time summary updates
- Empty state messages

## Technologies Used 🛠️

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS Grid, Flexbox, animations
- **JavaScript (ES6+)** - Logic, DOM manipulation, localStorage
- **LocalStorage API** - Data persistence
- **File API** - Import/export functionality

## Setup Instructions 🚀

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- A code editor (VS Code recommended)

### Installation Steps

1. **Download/Clone the project**
   ```
   Download the expense-tracker folder to your computer
   ```

2. **Run the Application**
   - Simply open `index.html` in your web browser
   - Or use VS Code Live Server extension for better development experience

### File Structure
```
expense-tracker/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # JavaScript logic and functionality
└── README.md           # Documentation (this file)
```

## How to Use 📖

### Adding a Transaction
1. Enter a description (e.g., "Salary", "Groceries")
2. Enter the amount
3. Select type: Income or Expense
4. Click "Add Transaction"

### Viewing Summary
- **Total Income** - Sum of all income transactions (green)
- **Total Expenses** - Sum of all expense transactions (red)
- **Balance** - Income minus Expenses (green if positive, red if negative)

### Filtering Transactions
- Click **All** to see all transactions
- Click **Income** to see only income
- Click **Expense** to see only expenses

### Deleting Transactions
- Click the 🗑️ button on any transaction
- Confirm deletion in the popup

### Export/Import
- **Export**: Click "📥 Export" to download transactions as JSON
- **Import**: Click "📤 Import" and select a previously exported JSON file

### Dark Mode
- Click the 🌙/☀️ button in the header to toggle dark mode
- Preference is saved in localStorage

### Clear All
- Click "🗑️ Clear All" to delete all transactions
- Requires confirmation

## Features Breakdown 🎯

### Data Persistence
- All transactions saved to localStorage
- Data persists after:
  - Page refresh
  - Browser close/reopen
  - Computer restart

### Responsive Design
- **Desktop** (>768px): Two-column layout
- **Tablet/Mobile** (<768px): Single column, stacked layout
- Touch-friendly buttons and inputs

### Animations
- Smooth slide-in for new transactions
- Hover effects on cards and buttons
- Transition effects for theme switching

### Input Validation
- Description required
- Amount must be a valid number
- Amount supports decimals (e.g., 1250.50)

### Browser Compatibility
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)

## Code Highlights 💡

### Clean Code Practices
- Modular function structure
- Meaningful variable names
- Comprehensive comments
- Separation of concerns (HTML/CSS/JS)

### Key Functions
- `addTransaction()` - Add new transaction
- `deleteTransaction(id)` - Remove transaction by ID
- `displayTransactions()` - Render filtered transactions
- `updateSummary()` - Calculate and display totals
- `saveTransactions()` - Persist to localStorage
- `exportTransactions()` - Download as JSON
- `importTransactions()` - Upload from JSON

### LocalStorage Structure
```json
{
  "transactions": [
    {
      "id": 1234567890,
      "description": "Salary",
      "amount": 50000,
      "type": "income",
      "date": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

## Usage Examples 💼

### Sample Transactions
**Income:**
- Salary: ₹50,000
- Freelance Work: ₹15,000
- Investment Returns: ₹5,000

**Expenses:**
- Rent: ₹20,000
- Groceries: ₹5,000
- Utilities: ₹3,000
- Entertainment: ₹2,000

**Result:**
- Total Income: ₹70,000
- Total Expenses: ₹30,000
- Balance: ₹40,000

## Future Enhancements 🚀

Potential features for future versions:
- Edit transaction functionality
- Category management
- Monthly/yearly reports
- Charts and graphs (Chart.js integration)
- Budget limits and alerts
- Recurring transactions
- Multi-currency support
- Search functionality
- Date range filtering

## Troubleshooting 🔧

**Data not saving?**
- Check if localStorage is enabled in browser
- Clear browser cache and try again
- Check browser console for errors

**Import not working?**
- Ensure file is valid JSON format
- Check file was exported from this app
- Verify file is not corrupted

**Layout issues?**
- Clear browser cache
- Ensure all files are in same directory
- Check browser compatibility

## Best Practices 📋

### For Users
- Add transactions regularly
- Use clear descriptions
- Export data periodically as backup
- Review summary weekly/monthly

### For Developers
- Code is well-commented
- Functions are modular and reusable
- CSS uses custom properties for theming
- JavaScript uses modern ES6+ features

## Security & Privacy 🔒

- All data stored locally in browser
- No server communication
- No data collection or tracking
- Export files contain only your transaction data

## License 📄

This project is open source and available for educational purposes.

---

**Developed as part of Amazon-style technical assignment**

For questions or issues, please refer to the code comments or browser console for debugging.

## Quick Start Commands

```bash
# No installation needed!
# Just open index.html in your browser

# Or use VS Code Live Server:
# 1. Install Live Server extension
# 2. Right-click index.html
# 3. Select "Open with Live Server"
```

---

**Happy Tracking! 💰**
