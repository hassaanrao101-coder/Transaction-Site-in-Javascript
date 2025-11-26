// const historyTable = document.getElementById("loginHistoryBody");
// const photoCheck = document.querySelectorAll("input[type='checkbox']")[0];
// const dateCheck = document.querySelectorAll("input[type='checkbox']")[1];
// const browserCheck = document.querySelectorAll("input[type='checkbox']")[2];
// const paginationContainer = document.getElementById("pagination");

// let loginHistory = JSON.parse(localStorage.getItem("loginHistory")) || [];

// const ITEMS_PER_PAGE = 5;
// let currentPage = 1;

// // Main rendering function with pagination
// function renderHistory(page = 1) {
//   historyTable.innerHTML = "";

//   if (loginHistory.length === 0) {
//     historyTable.innerHTML = <tr><td colspan="3" class="text-center text-gray-500 py-4">No login history yet.</td></tr>;
//     paginationContainer.innerHTML = "";
//     return;
//   }

//   const startIndex = (page - 1) * ITEMS_PER_PAGE;
//   const endIndex = startIndex + ITEMS_PER_PAGE;
//   const currentItems = loginHistory.slice(startIndex, endIndex);

//   currentItems.forEach(entry => {
//     const row = document.createElement("tr");
//     row.className = "text-center hover:bg-gray-100";
//     row.innerHTML = `
//       <td class="py-2 photo"><img src="${entry.photo}" class="w-12 h-12 rounded-full object-cover mx-auto"></td>
//       <td class="py-2 date">${entry.time}</td>
//       <td class="py-2 browser">${entry.browser}</td>
//     `;
//     historyTable.appendChild(row);
//   });

//   renderPagination();
//   // applyBlur(getActiveField());
// }

// // Render pagination buttons
// function renderPagination() {
//   paginationContainer.innerHTML = " ";

//   const pageCount = Math.ceil(loginHistory.length / ITEMS_PER_PAGE);
//   for (let i = 1; i <= pageCount; i++) {
//     const btn = document.createElement("button");
//     btn.textContent = i;
//     btn.className = px-3 py-1 border mx-1 rounded ${i === currentPage ? 'bg-blue-500 text-white' : 'bg-white text-black hover:bg-gray-100'};
//     btn.addEventListener("click", () => {
//       currentPage = i;
//       renderHistory(i);
//     });
//     paginationContainer.appendChild(btn);
//   }
// }

// // Blur handler
// // function applyBlur(activeField) {
// //   const photoCols = document.querySelectorAll(".photo");
// //   const dateCols = document.querySelectorAll(".date");
// //   const browserCols = document.querySelectorAll(".browser");

// //   photoCols.forEach(col => col.classList.add("blur-sm"));
// //   dateCols.forEach(col => col.classList.add("blur-sm"));
// //   browserCols.forEach(col => col.classList.add("blur-sm"));

// //   if (activeField === "photo") {
// //     photoCols.forEach(col => col.classList.remove("blur-sm"));
// //   } else if (activeField === "date") {
// //     dateCols.forEach(col => col.classList.remove("blur-sm"));
// //   } else if (activeField === "browser") {
// //     browserCols.forEach(col => col.classList.remove("blur-sm"));
// //   }
// // }

// // Get active checkbox
// function getActiveField() {
//   if (photoCheck.checked) return "photo";
//   if (dateCheck.checked) return "date";
//   if (browserCheck.checked) return "browser";
//   return null;
// }

// // Checkbox events
// photoCheck.addEventListener("change", () => {
//   photoCheck.checked = true;
//   dateCheck.checked = false;
//   browserCheck.checked = false;
//   applyBlur("photo");
// });

// dateCheck.addEventListener("change", () => {
//   photoCheck.checked = false;
//   dateCheck.checked = true;
//   browserCheck.checked = false;
//   applyBlur("date");
// });

// browserCheck.addEventListener("change", () => {
//   photoCheck.checked = false;
//   dateCheck.checked = false;
//   browserCheck.checked = true;
//   applyBlur("browser");
// });

// // Clear button
// document.getElementById("clearHistoryBtn").addEventListener("click", () => {
//   if (confirm("Are you sure you want to clear login history?")) {
//     localStorage.removeItem("loginHistory");
//     loginHistory = [];
//     currentPage = 1;
//     renderHistory();
//   }
// });

// // Initial call
// renderHistory();

// // Home redirect
// function goHome() {
//   window.location.href = "../components/home.html";
// }





// document.getElementById("clearHistoryBtn").addEventListener("click", () => {
//   // Remove login history from localStorage
//   localStorage.removeItem("loginHistory");

//   // Reset pagination and table content
//   currentLoginPage = 1;
//   renderLoginHistory();

//   // Optional alert
//   alert("Login history has been cleared.");
// });