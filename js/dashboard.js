
// ========================================
// Reporting Dashboard Module
// XYZ Logistics IT Management System
//
// This file handles:
// - Dashboard summary metrics
// - Asset status reporting
// - Ticket status reporting
// ========================================


// ========================================
// Asset Report Data
// ========================================

const assetReport = [

    {
        status: "Active",
        count: 2
    },

    {
        status: "Maintenance",
        count: 1
    },

    {
        status: "Retired",
        count: 1
    }

];


// ========================================
// Ticket Report Data
// ========================================

const ticketReport = [

    {
        status: "Open",
        count: 1
    },

    {
        status: "In Progress",
        count: 1
    },

    {
        status: "Resolved",
        count: 1
    },

    {
        status: "Closed",
        count: 1
    }

];


// ========================================
// Load Dashboard Cards
// ========================================

function loadDashboardCards() {

    document.getElementById("totalAssets").textContent = 4;

    document.getElementById("activeAssets").textContent = 2;

    document.getElementById("totalTickets").textContent = 4;

    document.getElementById("openTickets").textContent = 1;

}


// ========================================
// Render Asset Report Table
// ========================================

function renderAssetReport() {

    const tableBody =
        document.getElementById("assetReportBody");

    tableBody.innerHTML = "";

    assetReport.forEach(function (report) {

        const row =
            document.createElement("tr");

        row.innerHTML = `

            <td>${report.status}</td>

            <td>${report.count}</td>

        `;

        tableBody.appendChild(row);

    });

}


// ========================================
// Render Ticket Report Table
// ========================================

function renderTicketReport() {

    const tableBody =
        document.getElementById("ticketReportBody");

    tableBody.innerHTML = "";

    ticketReport.forEach(function (report) {

        const row =
            document.createElement("tr");

        row.innerHTML = `

            <td>${report.status}</td>

            <td>${report.count}</td>

        `;

        tableBody.appendChild(row);

    });

}


// ========================================
// Initial Page Load
// ========================================

loadDashboardCards();

renderAssetReport();

renderTicketReport();