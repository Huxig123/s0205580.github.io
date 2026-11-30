"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const quantityInput = document.getElementById("quantity");
    const optionSelect = document.getElementById("option");
    const optionContainer = document.getElementById("option-container");
    const propertyContainer = document.getElementById("property-container");
    const wiringCheckbox = document.getElementById("wiring-kit");
    const message = document.getElementById("message");
    const productRadios = document.querySelectorAll(
        'input[name="product"]'
    );

    function calculatePrice() {
        const selectedProduct = document.querySelector(
            'input[name="product"]:checked'
        ).value;
        const quantityText = quantityInput.value.trim();
        let quantity;
        let pricePerItem = 0;
        let total;

        optionContainer.hidden = selectedProduct !== "speaker";
        propertyContainer.hidden = selectedProduct !== "amplifier";

        if (!/^[0-9]+$/.test(quantityText)) {
            message.textContent =
                "Введите целое количество от 1.";
            message.className = "mt-3 text-danger";
            return;
        }

        quantity = parseInt(quantityText, 10);

        if (quantity < 1) {
            message.textContent =
                "Введите целое количество от 1.";
            message.className = "mt-3 text-danger";
            return;
        }

        if (selectedProduct === "wiper") {
            pricePerItem = 450;
        } else if (selectedProduct === "speaker") {
            pricePerItem = parseInt(optionSelect.value, 10);
        } else {
            pricePerItem = 3200;

            if (wiringCheckbox.checked) {
                pricePerItem = pricePerItem + 900;
            }
        }

        total = pricePerItem * quantity;

        message.textContent =
            "Стоимость заказа: " + total + " руб.";
        message.className = "mt-3 text-success";
    }

    productRadios.forEach(function (radio) {
        radio.addEventListener("change", calculatePrice);
    });

    quantityInput.addEventListener("input", calculatePrice);
    optionSelect.addEventListener("change", calculatePrice);
    wiringCheckbox.addEventListener("change", calculatePrice);

    calculatePrice();
});
