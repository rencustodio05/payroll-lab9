const form = document.getElementById("payrollForm");
const empName = document.getElementById("empName");
const hours = document.getElementById("hours");
const rate = document.getElementById("rate");
const tax = document.getElementById("tax");
const otherDed = document.getElementById("otherDed");
const tbody = document.getElementById("payrollTbody");
const sumEmployees = document.getElementById("sumEmployees");
const sumGross = document.getElementById("sumGross");
const sumDed = document.getElementById("sumDed");
const sumNet = document.getElementById("sumNet");
const resetBtn = document.getElementById("resetBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

let empCount = 0;
let totalGross = 0;
let totalDed = 0;
let totalNet = 0;
let isEditing = false;
let currentRow = null;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // get input values
    let name = empName.value;
    let h = parseFloat(hours.value);
    let r = parseFloat(rate.value);
    let t = parseFloat(tax.value);
    let o = parseFloat(otherDed.value);

    // validation 
    if (name === "" || isNaN(h) || isNaN(r) || isNaN(t) || isNaN(o)) {
        alert("Please fill in all required fields");
        return;
    }

    // computations
    let gross = h * r;
    let taxDed = gross * (t / 100);
    let net = gross - taxDed - o;

    if (isEditing) {
        // remove old totals
        let oldGross = parseFloat(currentRow.cells[4].textContent.replace("₱", ""));
        let oldTax = parseFloat(currentRow.cells[5].textContent.replace("₱", ""));
        let oldOther = parseFloat(currentRow.cells[6].textContent.replace("₱", ""));
        let oldNet = parseFloat(currentRow.cells[7].textContent.replace("₱", ""));

        totalGross -= oldGross;
        totalDed -= (oldTax + oldOther);
        totalNet -= oldNet;

        // update row
        currentRow.cells[1].textContent = name;
        currentRow.cells[2].textContent = h;
        currentRow.cells[3].textContent = r.toFixed(2);
        currentRow.cells[4].textContent = `₱${gross.toFixed(2)}`;
        currentRow.cells[5].textContent = `₱${taxDed.toFixed(2)}`;
        currentRow.cells[6].textContent = `₱${o.toFixed(2)}`;
        currentRow.cells[7].textContent = `₱${net.toFixed(2)}`;

        isEditing = false;
        currentRow = null;
    } else {
        empCount++;

        tbody.innerHTML += `
            <tr>
                <td>${empCount}</td>
                <td>${name}</td>
                <td>${h}</td>
                <td>${r.toFixed(2)}</td>
                <td>₱${gross.toFixed(2)}</td>
                <td>₱${taxDed.toFixed(2)}</td>
                <td>₱${o.toFixed(2)}</td>
                <td>₱${net.toFixed(2)}</td>
                <td>
                    <button onclick="editRow(this)">Edit</button>
                    <button onclick="deleteRow(this, ${gross}, ${taxDed + o}, ${net})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }

    // update totals 
    totalGross += gross;
    totalDed += taxDed + o;
    totalNet += net;

    sumEmployees.textContent = empCount;
    sumGross.textContent = `₱${totalGross.toFixed(2)}`;
    sumDed.textContent = `₱${totalDed.toFixed(2)}`;
    sumNet.textContent = `₱${totalNet.toFixed(2)}`;

    form.reset();
});

// EDIT ROW
function editRow(btn) {
    currentRow = btn.parentElement.parentElement;

    empName.value = currentRow.cells[1].textContent;
    hours.value = currentRow.cells[2].textContent;
    rate.value = currentRow.cells[3].textContent;

    // Calculate tax percentage from stored values
    let gross = parseFloat(currentRow.cells[4].textContent.replace("₱", ""));
    let taxDed = parseFloat(currentRow.cells[5].textContent.replace("₱", ""));
    let taxPercent = gross > 0 ? (taxDed / gross) * 100 : 0;
    tax.value = taxPercent.toFixed(2);

    otherDed.value = currentRow.cells[6].textContent.replace("₱", "");

    isEditing = true;
}

// DELETE ROW
function deleteRow(btn, gross, ded, net) {
    let row = btn.parentElement.parentElement;
    row.remove();

    empCount--;
    totalGross -= gross;
    totalDed -= ded;
    totalNet -= net;

    sumEmployees.textContent = empCount;
    sumGross.textContent = `₱${totalGross.toFixed(2)}`;
    sumDed.textContent = `₱${totalDed.toFixed(2)}`;
    sumNet.textContent = `₱${totalNet.toFixed(2)}`;
}

// RESET FORM
resetBtn.addEventListener("click", function () {
    form.reset();
});

// CLEAR ALL
clearAllBtn.addEventListener("click", function () {
    tbody.innerHTML = "";

    empCount = 0;
    totalGross = 0;
    totalDed = 0;
    totalNet = 0;

    sumEmployees.textContent = "0";
    sumGross.textContent = "₱0.00";
    sumDed.textContent = "₱0.00";
    sumNet.textContent = "₱0.00";
});