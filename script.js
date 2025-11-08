// Step 1: Get all HTML elements
const descInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const balance = document.getElementById("balance");
const clearBtn = document.getElementById("clearBtn");

let total = 0; // keeps total balance

// Step 2: Add new transaction
addBtn.addEventListener("click", () => {
  const desc = descInput.value.trim(); // remove extra spaces
  const amount = Number(amountInput.value); // convert string to number

  // validation check
  if (desc === "" || isNaN(amount) || amount === 0) {
    alert("Please enter valid description and amount!");
    return;
  }

  // Step 3: Create new list item
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${desc}</span>
    <span>${amount > 0 ? "+" : ""}₹${amount}</span>
    <button class="delete-btn">Delete</button>
  `;

  // Add color based on income or expense
  if (amount > 0) {
    li.classList.add("income");
  } else {
    li.classList.add("expense");
  }

  // Step 4: Add item to list
  list.appendChild(li);

  // Step 5: Update total balance
  total += amount;
  balance.textContent = `₹${total}`;

  // Step 6: Delete button functionality
  li.querySelector(".delete-btn").addEventListener("click", () => {
    list.removeChild(li);
    total -= amount;
    balance.textContent = `₹${total}`;
  });

  // Step 7: Clear input fields
  descInput.value = "";
  amountInput.value = "";
});

// Step 8: Clear all transactions
clearBtn.addEventListener("click", () => {
  list.innerHTML = "";
  total = 0;
  balance.textContent = "₹0";
});
