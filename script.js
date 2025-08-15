// ===== الاله فنكشن =====
function calculateMortgage() {
    const homePrice = parseFloat(document.getElementById("homePrice").value);
    const downPayment = parseFloat(document.getElementById("downPayment").value);
    const loanYears = parseFloat(document.getElementById("loanYears").value);
    const interestRate = parseFloat(document.getElementById("interestRate").value) / 100 / 12;
    const loanAmount = homePrice - downPayment;
    const numberOfPayments = loanYears * 12;

    const propertyTax = parseFloat(document.getElementById("propertyTax").value);
    const homeInsurance = parseFloat(document.getElementById("homeInsurance").value);
    const hoaFees = parseFloat(document.getElementById("hoaFees").value);
    const mortgageInsurance = parseFloat(document.getElementById("mortgageInsurance").value);

    const monthlyPrincipalInterest = 
        (loanAmount * interestRate) / (1 - Math.pow(1 + interestRate, -numberOfPayments));

    const totalMonthly = monthlyPrincipalInterest + propertyTax + homeInsurance + hoaFees + mortgageInsurance;

    document.getElementById("paymentDetails").innerHTML = `
        <p>Principal & Interest: $${monthlyPrincipalInterest.toFixed(2)}</p>
        <p>Property Tax: $${propertyTax}</p>
        <p>Home Insurance: $${homeInsurance}</p>
        <p>HOA Fees: $${hoaFees}</p>
        <p>Mortgage Insurance: $${mortgageInsurance}</p>
        <h4>Total Monthly Payment: $${totalMonthly.toFixed(2)}</h4>
    `;

    drawChart(monthlyPrincipalInterest, propertyTax, homeInsurance, hoaFees, mortgageInsurance);
}

// ===== الرسمه فنكشن=====
function drawChart(principalInterest, tax, insurance, hoa, pmi) {
    const ctx = document.getElementById("paymentChart").getContext("2d");
    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Principal & Interest", "Property Tax", "Home Insurance", "HOA Fees", "PMI"],
            datasets: [{
                data: [principalInterest, tax, insurance, hoa, pmi],
                backgroundColor: ["#003366", "#ffcc00", "#66ccff", "#ff9966", "#99cc33"]
            }]
        }
    });
}


document.querySelectorAll(".accordion-header").forEach(button => {
    button.addEventListener("click", () => {
        const item = button.parentElement;
        item.classList.toggle("active");
    });
});