// LOGIN PAGE TOGGLE
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

if(registerBtn && loginBtn){
registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});
}

// LOGIN FUNCTION
function login() {

    var correctUsername = "admin";
    var correctPassword = "1234";

    var enteredUsername = document.getElementById("username").value;
    var enteredPassword = document.getElementById("password").value;

    if(enteredUsername === correctUsername && enteredPassword === correctPassword) {
        window.location.href = "home.html";
    } else {
        document.getElementById("error").innerText = "Invalid Username or Password";
    }
}


// PO FORM SAVE PART
const poForm = document.getElementById("poForm");

if(poForm){
    poForm.addEventListener("submit", function(e){

        e.preventDefault();

        const data = {
            customerName: document.getElementById("customerName").value,
            poNo: document.getElementById("poNo").value,
            poDate: document.getElementById("poDate").value,
            backOrderNo: document.getElementById("backOrderNo").value,
            backOrderDate: document.getElementById("backOrderDate").value,
            supplierName: document.getElementById("supplierName").value,
            supplierInvoiceNo: document.getElementById("supplierInvoiceNo").value,
            supplierInvoiceDate: document.getElementById("supplierInvoiceDate").value,
            payment: document.getElementById("payment").value,
            customerInvoiceNo: document.getElementById("customerInvoiceNo").value
        };

        fetch("http://localhost:3000/savePO", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(res => res.text())
        .then(msg => {
            alert(msg);
            poForm.reset();
        });
    });
}
