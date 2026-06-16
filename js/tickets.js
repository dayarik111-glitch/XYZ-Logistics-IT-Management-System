
// ========================================
// Help Desk Ticketing System
// XYZ Logistics IT Management System
//
// This file handles:
// - Ticket data storage
// - Ticket table rendering
// - Ticket search functionality
// - Ticket detail display
// - Ticket creation
// - Ticket editing
// - Ticket summary metrics
// ========================================


// ========================================
// Sample Ticket Data
// ========================================

let tickets = [
{
    id: "T001",
    issue: "Printer Offline",
    priority: "High",
    status: "Open",
    assignedTo: "Michael Davis",
    date: "2025-06-01"
},
{
    id: "T002",
    issue: "Password Reset",
    priority: "Low",
    status: "Resolved",
    assignedTo: "Sarah Johnson",
    date: "2025-06-02"
},
{
    id: "T003",
    issue: "Network Connectivity",
    priority: "High",
    status: "In Progress",
    assignedTo: "David Wilson",
    date: "2025-06-03"
},
{
    id: "T004",
    issue: "Software Installation",
    priority: "Medium",
    status: "Closed",
    assignedTo: "Emily Brown",
    date: "2025-06-04"
}
];


// ========================================
// Tracks selected ticket for editing
// ========================================

let selectedTicketIndex = null;


// ========================================
// Returns status CSS class
// ========================================

function getTicketStatusClass(status) {

    if (status === "Open") {
        return "status-retired";
    }

    if (status === "In Progress") {
        return "status-maintenance";
    }

    return "status-active";

}


// ========================================
// Render Ticket Table
// ========================================

function renderTickets(ticketList = tickets) {

    const tableBody =
        document.getElementById("ticketTableBody");

    tableBody.innerHTML = "";

    ticketList.forEach((ticket, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${ticket.id}</td>
            <td>${ticket.issue}</td>
            <td>${ticket.priority}</td>
            <td class="${getTicketStatusClass(ticket.status)}">
                ${ticket.status}
            </td>
            <td>${ticket.assignedTo}</td>
        `;

        row.addEventListener("click", () => {

            showTicketDetails(ticket);
            populateTicketForm(ticket);

            selectedTicketIndex = index;

        });

        tableBody.appendChild(row);

    });

    updateTicketCards();

}


// ========================================
// Update Dashboard Cards
// ========================================

function updateTicketCards() {

    document.getElementById("totalTickets").textContent =
        tickets.length;

    document.getElementById("openTickets").textContent =
        tickets.filter(ticket =>
            ticket.status === "Open").length;

    document.getElementById("inProgressTickets").textContent =
        tickets.filter(ticket =>
            ticket.status === "In Progress").length;

    document.getElementById("resolvedTickets").textContent =
        tickets.filter(ticket =>
            ticket.status === "Resolved").length;

}


// ========================================
// Show Ticket Details
// ========================================

function showTicketDetails(ticket) {

    document.getElementById("ticketDetails").innerHTML = `

        <p><strong>Ticket ID:</strong> ${ticket.id}</p>

        <p><strong>Issue:</strong> ${ticket.issue}</p>

        <p><strong>Priority:</strong> ${ticket.priority}</p>

        <p><strong>Status:</strong> ${ticket.status}</p>

        <p><strong>Assigned To:</strong> ${ticket.assignedTo}</p>

        <p><strong>Date:</strong> ${ticket.date}</p>

    `;

}


// ========================================
// Populate Form For Editing
// ========================================

function populateTicketForm(ticket) {

    document.getElementById("ticketId").value =
        ticket.id;

    document.getElementById("issue").value =
        ticket.issue;

    document.getElementById("priority").value =
        ticket.priority;

    document.getElementById("ticketStatus").value =
        ticket.status;

    document.getElementById("assignedTechnician").value =
        ticket.assignedTo;

    document.getElementById("ticketDate").value =
        ticket.date;

}


// ========================================
// Search Functionality
// ========================================

document
    .getElementById("searchInput")
    .addEventListener("keyup", function () {

        const search =
            this.value.toLowerCase();

        const filtered =
            tickets.filter(ticket =>

                ticket.id.toLowerCase().includes(search) ||

                ticket.issue.toLowerCase().includes(search) ||

                ticket.status.toLowerCase().includes(search) ||

                ticket.assignedTo.toLowerCase().includes(search)

            );

        renderTickets(filtered);

    });


// ========================================
// Create/Edit Ticket
// ========================================

document
    .getElementById("ticketForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        const ticket = {

            id: document.getElementById("ticketId").value,

            issue: document.getElementById("issue").value,

            priority: document.getElementById("priority").value,

            status: document.getElementById("ticketStatus").value,

            assignedTo: document.getElementById("assignedTechnician").value,

            date: document.getElementById("ticketDate").value

        };

        if (selectedTicketIndex !== null) {

            tickets[selectedTicketIndex] = ticket;

        }
        else {

            tickets.push(ticket);

        }

        this.reset();

        selectedTicketIndex = null;

        renderTickets();

    });

// ========================================
// Clear Form Functionality
//
// Resets all form fields and exits
// edit mode so a new ticket can be created.
// ========================================

document
    .getElementById("clearTicketFormBtn")
    .addEventListener("click", function () {

        document
            .getElementById("ticketForm")
            .reset();

        // Exit edit mode
        selectedTicketIndex = null;

        // Reset details section
        document.getElementById("ticketDetails").innerHTML =
            "Select a ticket to view details.";

    });

// ========================================
// Delete Ticket
// ========================================

document
    .getElementById("deleteTicketBtn")
    .addEventListener("click", function () {

        if (selectedTicketIndex === null) {

            alert("Please select a ticket first.");

            return;

        }

        if (confirm("Are you sure you want to delete this ticket?")) {

            tickets.splice(selectedTicketIndex, 1);

            document
                .getElementById("ticketForm")
                .reset();

            selectedTicketIndex = null;

            document.getElementById("ticketDetails").innerHTML =
                "Select a ticket to view details.";

            renderTickets();

        }

    });
    
// ========================================
// Initial Page Load
// ========================================

renderTickets();