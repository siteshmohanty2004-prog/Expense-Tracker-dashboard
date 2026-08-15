Name-Sitesh Kumar Mohanty
Intern id-CITS6472
No of week-6
Project Name-Expense Tracker Dashboard
Scope of project-Development of a responsive Expense Tracker Dashboard using HTML, CSS, and JavaScript for recording, managing, and monitoring personal expenses. The dashboard provides expense summaries, balance and savings calculations, transaction management, and monthly expense visualization.



# 💰 Expense Tracker Dashboard

A simple and responsive **Expense Tracker Dashboard** built using HTML, CSS, and JavaScript.  
It helps users track their income, expenses, balance, savings, and recent transactions.

## 🚀 Features

- 📊 Monthly expense dashboard
- 💰 Total balance calculation
- 💵 Total income display
- 💸 Total expense calculation
- 🏦 Savings calculation
- ➕ Add new expenses
- 🧾 Display recent transactions
- 🗑️ Clear transactions
- 📱 Responsive design for mobile and desktop
- 🎨 Clean and modern dashboard UI

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- VS Code
- Git & GitHub

## 📁 Project Structure

```text
Expense-Tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
## source code
-- html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Expense Tracker Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
</head>

<body>

    <div class="container">

        <!-- Sidebar -->
        <aside class="sidebar">
            <h2>Expense<span>Tracker</span></h2>

            <nav>
                <a class="active">Dashboard</a>
                <a>Transactions</a>
                <a>Reports</a>
                <a>Settings</a>
            </nav>

            <div class="profile">
                <div class="avatar">U</div>
                <div>
                    <b>User</b>
                    <small>Personal Account</small>
                </div>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="main">

            <header>
                <div>
                    <h1>Expense Dashboard</h1>
                    <p>Track and manage your expenses easily.</p>
                </div>
                <button class="add-btn" onclick="openForm()">+ Add Expense</button>
            </header>

            <!-- Summary Cards -->
            <section class="cards">

                <div class="card">
                    <p>Total Balance</p>
                    <h2 id="balance">₹20,000</h2>
                    <span class="green">Available balance</span>
                </div>

                <div class="card">
                    <p>Total Income</p>
                    <h2 id="income">₹30,000</h2>
                    <span class="green">This month</span>
                </div>

                <div class="card">
                    <p>Total Expenses</p>
                    <h2 id="expense">₹10,000</h2>
                    <span class="red">This month</span>
                </div>

                <div class="card">
                    <p>Savings</p>
                    <h2 id="savings">₹20,000</h2>
                    <span class="blue">This month</span>
                </div>

            </section>

            <!-- Content -->
            <section class="content">

                <!-- Chart -->
                <div class="chart-box">
                    <div class="box-header">
                        <h2>Monthly Expenses</h2>
                        <select id="month">
                            <option>January</option>
                            <option>February</option>
                            <option>March</option>
                            <option>April</option>
                            <option>May</option>
                            <option>June</option>
                            <option>July</option>
                            <option selected>August</option>
                            <option>September</option>
                            <option>October</option>
                            <option>November</option>
                            <option>December</option>
                        </select>
                    </div>

                    <div class="chart">
                        <div class="bar" style="height:40%">
                            <span>₹2k</span>
                            <label>Mon</label>
                        </div>

                        <div class="bar" style="height:65%">
                            <span>₹3.5k</span>
                            <label>Tue</label>
                        </div>

                        <div class="bar" style="height:50%">
                            <span>₹2.7k</span>
                            <label>Wed</label>
                        </div>

                        <div class="bar" style="height:80%">
                            <span>₹4.5k</span>
                            <label>Thu</label>
                        </div>

                        <div class="bar" style="height:55%">
                            <span>₹3k</span>
                            <label>Fri</label>
                        </div>

                        <div class="bar" style="height:90%">
                            <span>₹5k</span>
                            <label>Sat</label>
                        </div>

                        <div class="bar" style="height:35%">
                            <span>₹1.8k</span>
                            <label>Sun</label>
                        </div>
                    </div>
                </div>

                <!-- Recent Transactions -->
                <div class="transactions">
                    <div class="box-header">
                        <h2>Recent Transactions</h2>
                        <button onclick="clearTransactions()">Clear</button>
                    </div>

                    <div id="transactionList">

                        <div class="transaction">
                            <div class="icon food">🍔</div>
                            <div class="transaction-info">
                                <b>Food</b>
                                <small>Today, 1:30 PM</small>
                            </div>
                            <strong class="amount">-₹500</strong>
                        </div>

                        <div class="transaction">
                            <div class="icon travel">🚗</div>
                            <div class="transaction-info">
                                <b>Travel</b>
                                <small>Yesterday, 8:00 AM</small>
                            </div>
                            <strong class="amount">-₹300</strong>
                        </div>

                        <div class="transaction">
                            <div class="icon shopping">🛍️</div>
                            <div class="transaction-info">
                                <b>Shopping</b>
                                <small>10 Aug, 5:20 PM</small>
                            </div>
                            <strong class="amount">-₹1,200</strong>
                        </div>

                    </div>
                </div>

            </section>

        </main>
    </div>


    <!-- Add Expense Popup -->
    <div class="modal" id="expenseModal">

        <div class="modal-content">

            <span class="close" onclick="closeForm()">&times;</span>

            <h2>Add New Expense</h2>

            <form id="expenseForm">

                <label>Expense Name</label>
                <input type="text" id="expenseName"
                       placeholder="Example: Food" required>

                <label>Amount</label>
                <input type="number" id="expenseAmount"
                       placeholder="Example: 500" required>

                <label>Category</label>
                <select id="category">
                    <option>Food</option>
                    <option>Travel</option>
                    <option>Shopping</option>
                    <option>Education</option>
                    <option>Entertainment</option>
                    <option>Other</option>
                </select>

                <button type="submit" class="submit-btn">
                    Add Expense
                </button>

            </form>

        </div>
    </div>

    <script src="script.js"></script>

</body>
</html>

--css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f5f7fb;
    color: #222;
}

.container {
    display: flex;
    min-height: 100vh;
}

/* Sidebar */

.sidebar {
    width: 240px;
    background: #111827;
    color: white;
    padding: 25px 20px;
    display: flex;
    flex-direction: column;
}

.sidebar h2 {
    margin-bottom: 40px;
}

.sidebar h2 span {
    color: #4f9cff;
}

.sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.sidebar nav a {
    padding: 14px;
    color: #cbd5e1;
    text-decoration: none;
    border-radius: 8px;
    cursor: pointer;
}

.sidebar nav a:hover,
.sidebar nav .active {
    background: #2563eb;
    color: white;
}

.profile {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 10px;
}

.profile small {
    display: block;
    color: #9ca3af;
}

.avatar {
    width: 40px;
    height: 40px;
    background: #2563eb;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Main */

.main {
    flex: 1;
    padding: 30px;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

header h1 {
    font-size: 30px;
}

header p {
    color: #6b7280;
    margin-top: 5px;
}

.add-btn {
    background: #2563eb;
    color: white;
    border: none;
    padding: 13px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
}

.add-btn:hover {
    background: #1d4ed8;
}

/* Cards */

.cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.card {
    background: white;
    padding: 22px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.06);
}

.card p {
    color: #6b7280;
}

.card h2 {
    margin: 10px 0;
    font-size: 25px;
}

.green {
    color: #16a34a;
}

.red {
    color: #dc2626;
}

.blue {
    color: #2563eb;
}

/* Content */

.content {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
    margin-top: 25px;
}

.chart-box,
.transactions {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.06);
}

.box-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.box-header button,
.box-header select {
    padding: 7px 12px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 6px;
}

/* Chart */

.chart {
    height: 280px;
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    padding-top: 30px;
}

.bar {
    width: 35px;
    background: #3b82f6;
    border-radius: 6px 6px 0 0;
    position: relative;
    min-height: 30px;
}

.bar span {
    position: absolute;
    top: -25px;
    font-size: 11px;
}

.bar label {
    position: absolute;
    bottom: -25px;
    left: 8px;
    font-size: 12px;
}

/* Transactions */

.transaction {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px 0;
    border-bottom: 1px solid #eee;
}

.icon {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #eef2ff;
}

.transaction-info {
    flex: 1;
}

.transaction-info small {
    display: block;
    color: #888;
    margin-top: 4px;
}

.amount {
    color: #dc2626;
}

/* Modal */

.modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    justify-content: center;
    align-items: center;
}

.modal-content {
    width: 400px;
    background: white;
    padding: 30px;
    border-radius: 12px;
    position: relative;
}

.close {
    position: absolute;
    right: 20px;
    top: 15px;
    font-size: 28px;
    cursor: pointer;
}

.modal-content h2 {
    margin-bottom: 20px;
}

.modal-content label {
    display: block;
    margin-top: 15px;
    margin-bottom: 5px;
}

.modal-content input,
.modal-content select {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 7px;
}

.submit-btn {
    width: 100%;
    margin-top: 20px;
    padding: 12px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 7px;
    cursor: pointer;
}

/* Responsive */

@media (max-width: 900px) {

    .sidebar {
        width: 180px;
    }

    .cards {
        grid-template-columns: repeat(2, 1fr);
    }

    .content {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {

    .sidebar {
        display: none;
    }

    .main {
        padding: 15px;
    }

    .cards {
        grid-template-columns: 1fr;
    }

    header {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
}

--javascript
let totalExpense = 2000;

function openForm() {
    document.getElementById("expenseModal").style.display = "flex";
}

function closeForm() {
    document.getElementById("expenseModal").style.display = "none";
}

document.getElementById("expenseForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("category").value;

    if (amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    totalExpense += amount;

    // Update expense
    document.getElementById("expense").innerText =
        "₹" + totalExpense.toLocaleString("en-IN");

    // Update balance
    let income = 30000;
    let balance = income - totalExpense;

    document.getElementById("balance").innerText =
        "₹" + balance.toLocaleString("en-IN");

    document.getElementById("savings").innerText =
        "₹" + balance.toLocaleString("en-IN");

    // Create transaction
    let transactionList =
        document.getElementById("transactionList");

    let transaction = document.createElement("div");

    transaction.className = "transaction";

    transaction.innerHTML = `
        <div class="icon">💰</div>

        <div class="transaction-info">
            <b>${name}</b>
            <small>${category} • Just now</small>
        </div>

        <strong class="amount">
            -₹${amount.toLocaleString("en-IN")}
        </strong>
    `;

    transactionList.prepend(transaction);

    // Clear form
    document.getElementById("expenseForm").reset();

    closeForm();

    alert("Expense added successfully!");
});


function clearTransactions() {

    document.getElementById("transactionList").innerHTML = "";

    totalExpense = 0;

    document.getElementById("expense").innerText = "₹0";

    document.getElementById("balance").innerText = "₹30,000";

    document.getElementById("savings").innerText = "₹30,000";
}


// Close popup when clicking outside
window.onclick = function(event) {

    let modal = document.getElementById("expenseModal");

    if (event.target === modal) {
        closeForm();
    }
};