const form = document.querySelector("#transactionForm");

const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");
const typeInput = document.querySelector("#type");

const transactionList =
    document.querySelector("#transactionList");

const incomeElement =
    document.querySelector("#income");

const expenseElement =
    document.querySelector("#expense");

const balanceElement =
    document.querySelector("#balance");

const searchInput =
    document.querySelector("#search");

const filterType =
    document.querySelector("#filterType");

const deleteAllButton =
    document.querySelector("#deleteAll");


// Array เก็บข้อมูล
let transactions = [

    {
        id: 1,
        title: "เงินค่าขนม",
        amount: 1000,
        type: "income",
        date: "2026-08-18",
        time: "08:00"
    },

    {
        id: 2,
        title: "ค่าอาหาร",
        amount: 80,
        type: "expense",
        date: "2026-08-18",
        time: "12:00"
    },

    {
        id: 3,
        title: "ค่าเดินทาง",
        amount: 50,
        type: "expense",
        date: "2026-08-18",
        time: "17:00"
    },

    {
        id: 4,
        title: "รายได้พิเศษ",
        amount: 500,
        type: "income",
        date: "2026-08-18",
        time: "18:00"
    },

    {
        id: 5,
        title: "ค่าขนม",
        amount: 30,
        type: "expense",
        date: "2026-08-18",
        time: "19:00"
    }

];


// Submit form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const date = dateInput.value;
    const time = timeInput.value;
    const type = typeInput.value;


    // ตรวจสอบข้อมูล
    if (title === "") {
        alert("กรุณากรอกชื่อรายการ");
        return;
    }

    if (amount <= 0) {
        alert("จำนวนเงินต้องมากกว่า 0");
        return;
    }

    if (type === "") {
        alert("กรุณาเลือกประเภท");
        return;
    }


    // สร้าง Object
    const transaction = {

        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        date: date,
        time: time

    };


    // เพิ่มข้อมูลลง Array
    transactions.push(transaction);


    renderTransactions();
    updateSummary();


    form.reset();

});


// แสดงรายการ
function renderTransactions() {

    transactionList.innerHTML = "";


    const keyword =
        searchInput.value.toLowerCase();

    const selectedType =
        filterType.value;


    const list =
        transactions.filter(function(transaction) {

            const searchResult =
                transaction.title
                    .toLowerCase()
                    .includes(keyword);

            const typeResult =
                selectedType === "all" ||
                transaction.type === selectedType;

            return searchResult && typeResult;

        });


    if (list.length === 0) {

        transactionList.innerHTML =
            `<li class="empty">ยังไม่มีรายการ</li>`;

        return;
    }


    // ใช้ forEach แสดงข้อมูล
    list.forEach(function(transaction) {

        const listItem =
            document.createElement("li");


        if (transaction.type === "income") {

            listItem.classList.add("income-item");

        } else {

            listItem.classList.add("expense-item");

        }


        const typeText =
            transaction.type === "income"
                ? "รายรับ"
                : "รายจ่าย";


        const amountClass =
            transaction.type === "income"
                ? "income-text"
                : "expense-text";


        const sign =
            transaction.type === "income"
                ? "+"
                : "-";


        listItem.innerHTML = `

            <div class="item-row">

                <div>
                    <div class="item-name">
                        ${transaction.title}
                    </div>

                    <div class="item-detail">
                        ${typeText}
                        |
                        ${transaction.date}
                        ${transaction.time
                            ? " | " + transaction.time
                            : ""}
                    </div>
                </div>

                <div>
                    <span class="${amountClass}">
                        ${sign}${transaction.amount.toLocaleString()}
                        บาท
                    </span>

                    <button
                        class="delete-btn"
                        onclick="deleteTransaction(${transaction.id})">
                        ลบ
                    </button>
                </div>

            </div>
        `;


        transactionList.appendChild(listItem);

    });

}


function updateSummary() {



    const incomes =
        transactions.filter(function(transaction) {

            return transaction.type === "income";

        });


    const totalIncome =
        incomes.reduce(function(total, transaction) {

            return total + transaction.amount;

        }, 0);



    const expenses =
        transactions.filter(function(transaction) {

            return transaction.type === "expense";

        });

    const totalExpense =
        expenses.reduce(function(total, transaction) {

            return total + transaction.amount;

        }, 0);


    const balance =
        totalIncome - totalExpense;


    incomeElement.textContent =
        totalIncome.toLocaleString() + " บาท";

    expenseElement.textContent =
        totalExpense.toLocaleString() + " บาท";

    balanceElement.textContent =
        balance.toLocaleString() + " บาท";


    if (balance < 0) {

        balanceElement.style.color = "#dc3f3f";

    } else {

        balanceElement.style.color = "#1769aa";

    }

}


function deleteTransaction(id) {

    const result =
        confirm("ต้องการลบรายการนี้หรือไม่?");

    if (!result) {
        return;
    }


    transactions =
        transactions.filter(function(transaction) {

            return transaction.id !== id;

        });


    renderTransactions();
    updateSummary();

}


deleteAllButton.addEventListener("click", function() {

    if (transactions.length === 0) {

        alert("ยังไม่มีข้อมูลให้ลบ");

        return;
    }


    const result =
        confirm("ต้องการลบข้อมูลทั้งหมดหรือไม่?");


    if (result) {

        transactions = [];

        renderTransactions();
        updateSummary();

    }

});


searchInput.addEventListener("input", function() {

    renderTransactions();

});

filterType.addEventListener("change", function() {

    renderTransactions();

});

renderTransactions();
updateSummary();