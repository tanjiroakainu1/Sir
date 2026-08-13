// ==========================================
// PRODUCT ARRAY
// JavaScript Array = ArrayList equivalent
// ==========================================

const products = [

    {
        id: 1,
        name: "Laptop",
        price: 35000.00
    },

    {
        id: 2,
        name: "Smartphone",
        price: 15000.50
    },

    {
        id: 3,
        name: "Keyboard",
        price: 850.75
    },

    {
        id: 4,
        name: "Mouse",
        price: 450.25
    },

    {
        id: 5,
        name: "Headset",
        price: 1250.00
    },

    {
        id: 6,
        name: "Printer",
        price: 1555.55
    }

];


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const productSelect =
    document.getElementById("productSelect");

const getPriceBtn =
    document.getElementById("getPriceBtn");

const priceDisplay =
    document.getElementById("priceDisplay");


// ==========================================
// DOM CONTENT LOADED
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadProducts();

    }
);


// ==========================================
// LOAD PRODUCTS INTO DROPDOWN
// ==========================================

function loadProducts() {

    products.forEach(function (product) {

        const option =
            document.createElement("option");


        // Product ID

        option.value = product.id;


        // Product Name

        option.textContent = product.name;


        // Add option to dropdown

        productSelect.appendChild(option);

    });

}


// ==========================================
// GET PRICE BUTTON
// ==========================================

getPriceBtn.addEventListener(
    "click",
    function () {

        getPrice();

    }
);


// ==========================================
// GET PRICE FUNCTION
// ==========================================

async function getPrice() {

    // Get selected Product ID

    const productId =
        productSelect.value;


    // Check if no product was selected

    if (productId === "") {

        alert("Please select a product.");

        priceDisplay.textContent =
            "Price : P 0.00";

        return;
    }


    try {

        // ==================================
        // AXIOS GET REQUEST
        // ==================================

        const response = await axios.get(
            "index.php?action=price&id=" + productId
        );


        // Get response data

        const data = response.data;


        // ==================================
        // CHECK FOR ERROR
        // ==================================

        if (data.error) {

            priceDisplay.textContent =
                data.error;

            return;
        }


        // ==================================
        // GET PRICE
        // ==================================

        const price =
            parseFloat(data.price);


        // ==================================
        // FORMAT PRICE TO 2 DECIMAL PLACES
        // ==================================

        const formattedPrice =
            price.toFixed(2);


        // ==================================
        // DISPLAY PRICE
        // ==================================

        priceDisplay.textContent =
            "Price : P " + formattedPrice;


    } catch (error) {

        console.error(
            "Error getting price:",
            error
        );


        priceDisplay.textContent =
            "Error getting price.";

    }

}