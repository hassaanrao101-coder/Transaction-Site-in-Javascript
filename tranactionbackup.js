<!-- 
<script>
  const ValidCardNumber = "4242424242424242";
  const ValidCVC = "357";

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("payBtn").addEventListener("click", makeTransaction);
  });

  function makeTransaction() {
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const expiryDateValue = document.getElementById("expiryDate").value;
    const transactionAmountInput = document.getElementById("amount");
    const amount = parseFloat(transactionAmountInput.value);
    const cvc = document.getElementById("cvc").value.trim();

    if (!cardNumber || !expiryDateValue || isNaN(amount) || !cvc) {
      alert("Please fill in all fields.");
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!currentUser || !currentUser.username) {
      alert("User not logged in.");
      return;
    }

    const username = currentUser.username;
    const balanceKey = `userBalance_${username}`;
    const tnxKey = `tnxHistory_${username}`;

    let currentBalance = parseFloat(localStorage.getItem(balanceKey)) || currentUser.balance || 0;

    const transaction = {
      cardNumber,
      amount: amount,
      date: new Date().toLocaleString(),
      cvc,
      status: "",
    };

    // Validation Checks
    const expiryDate = new Date(expiryDateValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (cardNumber !== ValidCardNumber) {
      // transaction.status = " Failed (Invalid Card)";
      transaction.status = "failed ";
    } else if (expiryDate <= today) {
      transaction.status = " Failed (Card Expired)";
    } else if (cvc !== ValidCVC) {
      // transaction.status = " Failed (Invalid CVC)";
      transaction.status = "failed";
    } else if (amount <= 0) {
      // transaction.status = " Failed (Invalid Amount)";
      transaction.status = "failed";
    } else if (amount > currentBalance) {
      transaction.status = " Failed (Insufficient Balance)";
    } else {
      const newBalance = currentBalance - amount;
      localStorage.setItem(balanceKey, newBalance);
      currentUser.balance = newBalance;
      localStorage.setItem("loggedInUser", JSON.stringify(currentUser));

      transaction.status = " Success";
      transaction.amount = `${amount}`;
      alert(`Transaction successful. Remaining Balance: Rs. ${newBalance}`);
    }

    const history = JSON.parse(localStorage.getItem(tnxKey)) || [];
    history.unshift(transaction);
    localStorage.setItem(tnxKey, JSON.stringify(history));

    if (typeof renderTransactionTable === "function") renderTransactionTable();

    if (transaction.status === "Success") {
      window.location.href = "profile.html";
    } else {
      alert(transaction.status);
    }
  }
  
</script> -->