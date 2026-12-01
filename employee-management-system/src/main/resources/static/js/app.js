// =====================================================
// Employee Management System - Frontend (Vanilla JS)
// All data comes from the Spring Boot REST API.
// =====================================================

const BASE_URL = "/api/v1/employees";

// Id of the employee being edited (null = add mode)
let editingId = null;

// Shortcut for document.getElementById
const $ = (id) => document.getElementById(id);

// ---------------------------------------------------
// Helpers
// ---------------------------------------------------

// Generic fetch wrapper: handles JSON, 204 and HTTP errors
async function apiRequest(url, options = {}) {
    let response;
    try {
        response = await fetch(url, {
            headers: { "Content-Type": "application/json" },
            ...options
        });
    } catch (networkError) {
        throw new Error("Cannot connect to the server. Is the Spring Boot application running?");
    }

    if (response.status === 204) {
        return null; // DELETE success - no body
    }

    const text = await response.text();
    let data = null;
    if (text) {
        try {
            data = JSON.parse(text);
        } catch (e) {
            data = { message: text };
        }
    }

    if (!response.ok) {
        let message = (data && data.message) ? data.message : "Request failed with status " + response.status;
        if (data && data.errors) {
            message += ": " + Object.values(data.errors).join(", ");
        }
        throw new Error(message);
    }
    return data;
}

// Show a Bootstrap alert that disappears automatically
function showAlert(message, type = "success") {
    const wrapper = document.createElement("div");
    wrapper.className = "alert alert-" + type + " alert-dismissible fade show shadow";
    wrapper.setAttribute("role", "alert");

    const text = document.createElement("span");
    text.textContent = message; // textContent -> safe from HTML injection
    wrapper.appendChild(text);

    const close = document.createElement("button");
    close.type = "button";
    close.className = "btn-close";
    close.setAttribute("data-bs-dismiss", "alert");
    wrapper.appendChild(close);

    $("alertBox").appendChild(wrapper);
    setTimeout(() => {
        if (wrapper.parentNode) {
            bootstrap.Alert.getOrCreateInstance(wrapper).close();
        }
    }, 5000);
}

function formatMoney(value) {
    return Number(value).toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

function formatDate(isoDate) {
    // isoDate looks like 2024-05-15
    const parts = isoDate.split("-");
    return parts[2] + "-" + parts[1] + "-" + parts[0];
}

function todayIso() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + mm + "-" + dd;
}

function cell(text, className) {
    const td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
}

// ---------------------------------------------------
// Rendering
// ---------------------------------------------------

// Draw rows into a table body. withActions=true adds Edit/Delete buttons.
function renderRows(tbodyId, employees, withActions) {
    const tbody = $(tbodyId);
    tbody.innerHTML = "";

    if (!employees.length) {
        const tr = document.createElement("tr");
        const td = cell("No employees found.", "text-center text-muted py-4");
        td.colSpan = withActions ? 6 : 5;
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }

    employees.forEach((emp) => {
        const tr = document.createElement("tr");
        tr.appendChild(cell(emp.empNo));
        tr.appendChild(cell(emp.empName));
        tr.appendChild(cell(formatDate(emp.doj)));
        tr.appendChild(cell(emp.gender));
        tr.appendChild(cell(formatMoney(emp.bsalary), "text-end"));

        if (withActions) {
            const actions = document.createElement("td");
            actions.className = "text-center text-nowrap";

            const editBtn = document.createElement("button");
            editBtn.className = "btn btn-sm btn-outline-primary me-1";
            editBtn.innerHTML = '<i class="bi bi-pencil"></i> Edit';
            editBtn.addEventListener("click", () => editEmployee(emp.empNo));

            const delBtn = document.createElement("button");
            delBtn.className = "btn btn-sm btn-outline-danger";
            delBtn.innerHTML = '<i class="bi bi-trash"></i> Delete';
            delBtn.addEventListener("click", () => deleteEmployee(emp.empNo, emp.empName));

            actions.appendChild(editBtn);
            actions.appendChild(delBtn);
            tr.appendChild(actions);
        }
        tbody.appendChild(tr);
    });
}

function updateStats(employees) {
    $("totalCount").textContent = employees.length;
    const total = employees.reduce((sum, e) => sum + Number(e.bsalary), 0);
    $("totalSalary").textContent = formatMoney(total);
}

// ---------------------------------------------------
// CRUD operations
// ---------------------------------------------------

// GET all employees
async function loadEmployees() {
    try {
        const employees = await apiRequest(BASE_URL);
        renderRows("employeeTableBody", employees, true);
        updateStats(employees);
        $("viewLabel").textContent = "Showing: All employees";
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// Read and validate the form. Returns an object or null.
function getFormData() {
    const name = $("empName").value.trim();
    const doj = $("doj").value;
    const gender = $("gender").value;
    const salaryText = $("bsalary").value;
    const salary = parseFloat(salaryText);

    let valid = true;
    const mark = (id, ok) => {
        $(id).classList.toggle("is-invalid", !ok);
        if (!ok) valid = false;
    };

    mark("empName", name.length > 0 && name.length <= 100);
    mark("doj", doj !== "" && doj <= todayIso());
    mark("gender", gender !== "");
    mark("bsalary", salaryText !== "" && !isNaN(salary) && salary > 0);

    if (!valid) {
        showAlert("Please correct the highlighted fields.", "warning");
        return null;
    }
    return { empName: name, doj: doj, gender: gender, bsalary: salary };
}

// POST - add employee
async function addEmployee() {
    const data = getFormData();
    if (!data) return;
    try {
        await apiRequest(BASE_URL, { method: "POST", body: JSON.stringify(data) });
        showAlert("Employee added successfully.", "success");
        resetForm();
        loadEmployees();
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// GET one employee and fill the form for editing
async function editEmployee(empNo) {
    try {
        const emp = await apiRequest(BASE_URL + "/" + empNo);
        editingId = emp.empNo;
        $("empNo").value = emp.empNo;
        $("empName").value = emp.empName;
        $("doj").value = emp.doj;
        $("gender").value = emp.gender;
        $("bsalary").value = emp.bsalary;
        clearInvalid();

        $("formTitle").textContent = "Update Employee (Emp No: " + emp.empNo + ")";
        $("addBtn").disabled = true;
        $("updateBtn").disabled = false;
        $("register").scrollIntoView({ behavior: "smooth" });
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// PUT - update employee
async function updateEmployee() {
    if (editingId === null) {
        showAlert("Click Edit on a record first.", "warning");
        return;
    }
    const data = getFormData();
    if (!data) return;
    try {
        await apiRequest(BASE_URL + "/" + editingId, { method: "PUT", body: JSON.stringify(data) });
        showAlert("Employee updated successfully.", "success");
        resetForm();
        loadEmployees();
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// DELETE - with confirmation dialog
async function deleteEmployee(empNo, empName) {
    if (!confirm("Are you sure you want to delete " + empName + " (Emp No: " + empNo + ")?")) {
        return;
    }
    try {
        await apiRequest(BASE_URL + "/" + empNo, { method: "DELETE" });
        showAlert("Employee deleted successfully.", "success");
        if (editingId === empNo) resetForm();
        loadEmployees();
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

function clearInvalid() {
    ["empName", "doj", "gender", "bsalary"].forEach((id) => $(id).classList.remove("is-invalid"));
}

function resetForm() {
    $("employeeForm").reset();
    editingId = null;
    $("empNo").value = "";
    clearInvalid();
    $("formTitle").textContent = "Employee Registration";
    $("addBtn").disabled = false;
    $("updateBtn").disabled = true;
}

// ---------------------------------------------------
// Search (inside Records table)
// ---------------------------------------------------
async function quickSearch() {
    const letter = $("quickLetter").value.trim();
    if (!/^[A-Za-z]$/.test(letter)) {
        showAlert("Enter a single letter (A-Z) to search.", "warning");
        return;
    }
    try {
        const list = await apiRequest(BASE_URL + "/reports/prefix?letter=" + encodeURIComponent(letter));
        renderRows("employeeTableBody", list, true);
        $("viewLabel").textContent = "Showing: names starting with '" + letter.toUpperCase() + "' (" + list.length + ")";
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// ---------------------------------------------------
// Reports
// ---------------------------------------------------
function showReport(title, list) {
    $("reportResultWrap").style.display = "block";
    $("reportTitle").textContent = title + " - " + list.length + " record(s)";
    renderRows("reportTableBody", list, false);
    $("reportResultWrap").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function runPrefixReport() {
    const letter = $("reportLetter").value.trim();
    if (!/^[A-Za-z]$/.test(letter)) {
        showAlert("Enter a single letter (A-Z).", "warning");
        return;
    }
    try {
        const list = await apiRequest(BASE_URL + "/reports/prefix?letter=" + encodeURIComponent(letter));
        showReport("Name Prefix Report (starts with '" + letter.toUpperCase() + "')", list);
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

async function runExperienceReport() {
    const yearsText = $("reportYears").value;
    const years = parseInt(yearsText, 10);
    if (yearsText === "" || isNaN(years) || years < 0) {
        showAlert("Enter valid minimum years (0 or more).", "warning");
        return;
    }
    try {
        const list = await apiRequest(BASE_URL + "/reports/experience?years=" + years);
        showReport("Experience Report (joined before " + years + " year(s) ago)", list);
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

async function runSalaryReport() {
    const salaryText = $("reportSalary").value;
    const salary = parseFloat(salaryText);
    if (salaryText === "" || isNaN(salary) || salary < 0) {
        showAlert("Enter a valid minimum salary (0 or more).", "warning");
        return;
    }
    try {
        const list = await apiRequest(BASE_URL + "/reports/salary?minSalary=" + encodeURIComponent(salaryText));
        showReport("Salary Report (salary >= " + formatMoney(salary) + ")", list);
    } catch (err) {
        showAlert(err.message, "danger");
    }
}

// ---------------------------------------------------
// Page start-up
// ---------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    $("doj").max = todayIso(); // cannot pick a future date

    $("addBtn").addEventListener("click", addEmployee);
    $("updateBtn").addEventListener("click", updateEmployee);
    $("resetBtn").addEventListener("click", resetForm);
    $("employeeForm").addEventListener("submit", (e) => {
        e.preventDefault();
        if (editingId === null) addEmployee(); else updateEmployee();
    });

    $("quickSearchBtn").addEventListener("click", quickSearch);
    $("showAllBtn").addEventListener("click", () => { $("quickLetter").value = ""; loadEmployees(); });

    $("prefixBtn").addEventListener("click", runPrefixReport);
    $("experienceBtn").addEventListener("click", runExperienceReport);
    $("salaryBtn").addEventListener("click", runSalaryReport);

    // Highlight active sidebar link
    document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".sidebar .nav-link").forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    loadEmployees();
});
