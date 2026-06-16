
// ========================================
// IT Asset Management Module
// XYZ Logistics IT Management System
//
// This file handles:
// - Asset data storage
// - Asset table rendering
// - Asset search functionality
// - Asset detail display
// - Asset creation
// - Asset editing
// - Summary dashboard metrics
// ========================================


// ========================================
// Sample Asset Data
// Stores asset information for the prototype
// ========================================

let assets = [
{
    id: "A001",
    name: "Dell Latitude 5540",
    category: "Laptop",
    status: "Active",
    assignedTo: "John Smith",
    purchaseDate: "2025-01-15"
},
{
    id: "A002",
    name: "HP EliteDesk",
    category: "Desktop",
    status: "Active",
    assignedTo: "Jane Doe",
    purchaseDate: "2025-02-10"
},
{
    id: "A003",
    name: "Brother Printer",
    category: "Printer",
    status: "Maintenance",
    assignedTo: "IT Department",
    purchaseDate: "2024-11-20"
},
{
    id: "A004",
    name: "Cisco Switch",
    category: "Network",
    status: "Retired",
    assignedTo: "Warehouse A",
    purchaseDate: "2022-06-14"
}
];


// ========================================
// Tracks the currently selected asset
// Used when editing existing records
// ========================================

let selectedAssetIndex = null;


// ========================================
// Determines which CSS status class
// should be applied to the asset status
// ========================================

function getStatusClass(status) {

    if (status === "Active") {
        return "status-active";
    }

    if (status === "Maintenance") {
        return "status-maintenance";
    }

    return "status-retired";
}


// ========================================
// Renders assets into the asset table
//
// If no list is provided,
// all assets are displayed.
// ========================================

function renderAssets(assetList = assets) {

    const tableBody =
        document.getElementById("assetTableBody");

    tableBody.innerHTML = "";

    assetList.forEach((asset, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${asset.id}</td>
            <td>${asset.name}</td>
            <td>${asset.category}</td>
            <td class="${getStatusClass(asset.status)}">
                ${asset.status}
            </td>
            <td>${asset.assignedTo}</td>
        `;

        // Display asset details when row is clicked
        row.addEventListener("click", () => {

            showAssetDetails(asset);
            populateForm(asset);

            selectedAssetIndex = index;

        });

        tableBody.appendChild(row);

    });

    updateCards();

}


// ========================================
// Updates the summary dashboard cards
//
// Displays:
// - Total Assets
// - Active Assets
// - Maintenance Assets
// - Retired Assets
// ========================================

function updateCards() {

    document.getElementById("totalAssets").textContent =
        assets.length;

    document.getElementById("activeAssets").textContent =
        assets.filter(asset =>
            asset.status === "Active").length;

    document.getElementById("maintenanceAssets").textContent =
        assets.filter(asset =>
            asset.status === "Maintenance").length;

    document.getElementById("retiredAssets").textContent =
        assets.filter(asset =>
            asset.status === "Retired").length;

}


// ========================================
// Displays detailed asset information
// in the Asset Details section
// ========================================

function showAssetDetails(asset) {

    document.getElementById("assetDetails").innerHTML = `

        <p><strong>Asset ID:</strong> ${asset.id}</p>

        <p><strong>Asset Name:</strong> ${asset.name}</p>

        <p><strong>Category:</strong> ${asset.category}</p>

        <p><strong>Status:</strong> ${asset.status}</p>

        <p><strong>Assigned To:</strong> ${asset.assignedTo}</p>

        <p><strong>Purchase Date:</strong> ${asset.purchaseDate}</p>

    `;

}


// ========================================
// Populates the form fields with
// existing asset information
//
// Used for editing assets
// ========================================

// ========================================
// Populates the form fields with
// existing asset information
//
// Used for editing assets
// ========================================

function populateForm(asset) {

    document.getElementById("assetId").value =
        asset.id;

    document.getElementById("assetName").value =
        asset.name;

    document.getElementById("category").value =
        asset.category;

    document.getElementById("status").value =
        asset.status;

    document.getElementById("assignedTo").value =
        asset.assignedTo;

    document.getElementById("purchaseDate").value =
        asset.purchaseDate;

}


// ========================================
// Asset Search Functionality
//
// Filters assets based on:
// - Asset ID
// - Asset Name
// - Assigned User
// - Status
// ========================================

document
    .getElementById("searchInput")
    .addEventListener("keyup", function () {

        const search =
            this.value.toLowerCase();

        const filtered =
            assets.filter(asset =>

                asset.id.toLowerCase().includes(search) ||

                asset.name.toLowerCase().includes(search) ||

                asset.assignedTo.toLowerCase().includes(search) ||

                asset.status.toLowerCase().includes(search)

            );

        renderAssets(filtered);

    });


// ========================================
// Add Asset / Edit Asset Functionality
//
// If an asset is selected:
//      Update existing record
//
// If no asset is selected:
//      Create new record
// ========================================

document
    .getElementById("assetForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

    const asset = {

        id: document.getElementById("assetId").value,

        name: document.getElementById("assetName").value,

        category: document.getElementById("category").value,

        status: document.getElementById("status").value,

        assignedTo: document.getElementById("assignedTo").value,

        purchaseDate: document.getElementById("purchaseDate").value

        };

        // Update existing asset
        if (selectedAssetIndex !== null) {

            assets[selectedAssetIndex] = asset;

        }

        // Add new asset
        else {

            assets.push(asset);

        }

        // Clear form after save
        this.reset();

        // Reset edit mode
        selectedAssetIndex = null;

        // Refresh asset table
        renderAssets();

    });

// ========================================
// Clear Form Functionality
//
// Resets all form fields and exits
// edit mode so a new asset can be created.
// ========================================

document
    .getElementById("clearFormBtn")
    .addEventListener("click", function () {

        document
            .getElementById("assetForm")
            .reset();

        // Exit edit mode
        selectedAssetIndex = null;

        // Reset details section
        document.getElementById("assetDetails").innerHTML =
            "Select an asset to view details.";

    });
    

// ========================================
// Delete Asset Functionality
//
// Removes the selected asset from the
// asset array and refreshes the page data.
//
// Asset must be selected before deletion.
// ========================================

document
    .getElementById("deleteAssetBtn")
    .addEventListener("click", function () {

        // Ensure an asset is selected
        if (selectedAssetIndex === null) {

            alert(
                "Please select an asset before deleting."
            );

            return;

        }

        // Confirmation prompt
        const confirmDelete = confirm(
            "Are you sure you want to delete this asset?"
        );

        if (!confirmDelete) {

            return;

        }

        // Remove asset from array
        assets.splice(selectedAssetIndex, 1);

        // Exit edit mode
        selectedAssetIndex = null;

        // Clear form
        document
            .getElementById("assetForm")
            .reset();

        // Reset details section
        document.getElementById("assetDetails").innerHTML =
            "Select an asset to view details.";

        // Refresh table and dashboard cards
        renderAssets();

    });
// ========================================
// Initial Page Load
//
// Displays asset data when the page
// first loads
// ========================================

renderAssets();