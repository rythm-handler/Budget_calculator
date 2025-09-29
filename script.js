// user name
function user_Name() {
  let username = document.getElementById('user_Name').value;

  if (!username) {
    alert('Enter your username');
    return;
  }

  let user = {
    user1: username
  };

  // ✅ store under fixed key "user"
  localStorage.setItem("user", JSON.stringify(user));

  alert(`Welcome ${username}, You are logged in`);
  window.location = '/home.html';
}

// Show logged-in user
window.onload = function () {
  let user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    document.getElementById("u_n").innerText = `Welcome ${user.user1}`;
  }
};

// Logout
function logOut() {
  localStorage.clear();
  window.location = "/index.html";
}

// Add Transaction
function addTransaction() {
  let amount = document.getElementById("amount").value;
  let type = document.getElementById("type").value;

  if (!amount || amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  let transaction = { type, amount: parseFloat(amount) };

  // Get existing data
  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("amount").value = ""; // clear input
  loadTransactions();
}

// Load Transactions
function loadTransactions() {
  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  let income = 0,
    expense = 0;

  let list = "";
  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;

    list += `<tr>
        <td class="p-2 border">${t.type}</td>
        <td class="p-2 border">₹${t.amount}</td>
      </tr>`;
  });

  document.getElementById("transactionList").innerHTML = list;
  document.getElementById("income").innerText = `Total Income: ₹${income}`;
  document.getElementById("expense").innerText = `Total Expense: ₹${expense}`;
  document.getElementById("balance").innerText = `Balance: ₹${income - expense}`;
}


function ClearAmount(){
    localStorage.clear();
}