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