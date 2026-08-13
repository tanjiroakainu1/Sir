<?php

// ==========================================
// PRODUCT PRICES
// ==========================================

$prices = [
    1 => 35000.00,
    2 => 15000.50,
    3 => 850.75,
    4 => 450.25,
    5 => 1250.00,
    6 => 1555.55
];


// ==========================================
// AUTOMATICALLY OPEN index.html
// ==========================================

if (!isset($_GET["action"])) {

    include "index.html";

    exit;
}


// ==========================================
// API RESPONSE
// ==========================================

header("Content-Type: application/json");


// ==========================================
// GET PRICE API
// ==========================================

if ($_GET["action"] === "price") {

    // Check if Product ID exists

    if (!isset($_GET["id"])) {

        echo json_encode([
            "error" => "Product ID is required."
        ]);

        exit;
    }


    // Get Product ID

    $productId = intval($_GET["id"]);


    // Find Product Price

    if (isset($prices[$productId])) {

        echo json_encode([
            "id" => $productId,
            "price" => $prices[$productId]
        ]);

    } else {

        echo json_encode([
            "error" => "Product not found."
        ]);
    }

    exit;
}


// ==========================================
// INVALID ACTION
// ==========================================

echo json_encode([
    "error" => "Invalid API action."
]);

?>