// {% extends "home.html" %}
// {% load static %}

// {% block js %} 
// <link rel="stylesheet" href="{% static 'js/script.js' %}">{% endblock %}

{/* {% block content %} */}

document.addEventListener("DOMContentLoaded", function () {
    const shippingFee = 5.00;
    const tax = 2.90;
    const discount = 20.00;

  function updateCartSummary() {
      let totalItemsAmount = 0;

document.querySelectorAll("tbody tr").forEach(row => {
        const quantity = parseInt(row.querySelector(".quantity-value").textContent);
        const priceText = row.querySelectorAll("td")[2].textContent;
        const price = parseFloat(priceText.replace("$", ""));

        const subtotal = quantity * price;
        row.querySelector(".subtotal").textContent = `$${subtotal.toFixed(2)}`;
        totalItemsAmount += subtotal;
});

        // Update summary section
document.querySelector(".cart-summary .summary-row:nth-child(2) span:last-child").textContent = `$${totalItemsAmount.toFixed(2)}`;

      const grandTotal = totalItemsAmount + shippingFee + tax - discount;
document.querySelector(".cart-summary .summary-row.total span:last-child").textContent = `$${grandTotal.toFixed(2)}`;
}

    // Add event listeners to + and - buttons
document.querySelectorAll(".quantity-controls").forEach(control => {
        const minusBtn = control.querySelectorAll(".quantity-btn")[0];
        const plusBtn = control.querySelectorAll(".quantity-btn")[1];
        const quantityValue = control.querySelector(".quantity-value");

plusBtn.addEventListener("click", () => {
      let count = parseInt(quantityValue.textContent);
        quantityValue.textContent = ++count;
          updateCartSummary();
});

  minusBtn.addEventListener("click", () => {
    let count = parseInt(quantityValue.textContent);
      if (count > 0) {
         quantityValue.textContent = --count;
            updateCartSummary();
            }
  });
});

    // Initialize
    updateCartSummary();
});

{/* {% endblock %} */}