/*
====================================================
GRIDGUARD AI
Smart Electricity Complaint & Monitoring System

Developed By:
SHAIK MOHAMMED NOUMAN

Department:
Electrical & Electronics Engineering

Version:
2.0

Copyright © 2026
All Rights Reserved

====================================================
*/

let complaintCount = 0;
let map;
let marker;

window.onload = function () {

    // Initialize Map
    map = L.map('map').setView([15.8281, 78.0373], 8);

    L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
            attribution: '© OpenStreetMap'
        }
    ).addTo(map);

    // Load saved complaints
    let savedComplaints = localStorage.getItem("complaints");

    if (savedComplaints) {
        document.getElementById("complaints").innerHTML = savedComplaints;
    }

    // Update complaint count
    complaintCount = document.querySelectorAll(".card").length;

    let countElement = document.getElementById("count");

    if (countElement) {
        countElement.innerText = complaintCount;
    }
};

function submitComplaint() {

    let name = document.getElementById("name").value;
    let location = document.getElementById("location").value;
    let issue = document.getElementById("issue").value;
    let description = document.getElementById("description").value;

    if (
        name.trim() === "" ||
        location.trim() === "" ||
        issue === "" ||
        description.trim() === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let category = "";
    let severity = "";
    let severityClass = "";

    switch (issue) {

        case "Power Outage":
            category = "Distribution Line Fault";
            severity = "High";
            severityClass = "high";
            break;

        case "Low Voltage":
            category = "Voltage Drop";
            severity = "Medium";
            severityClass = "medium";
            break;

        case "High Voltage":
            category = "Over Voltage";
            severity = "Medium";
            severityClass = "medium";
            break;

        case "Transformer Fault":
            category = "Transformer Overload";
            severity = "Critical";
            severityClass = "critical";
            break;

        default:
            category = "Unknown";
            severity = "Low";
            severityClass = "";
    }

    let reportTime = new Date().toLocaleString();

    complaintCount++;
    document.getElementById("count").innerText = complaintCount;

    // Add Marker To Map
    if (marker) {
        map.removeLayer(marker);
    }

    marker = L.marker([15.8281, 78.0373]).addTo(map);

    marker.bindPopup(
        `<b>${issue}</b><br>${location}`
    ).openPopup();

    let complaintCard = `
        <div class="card">

            <h3>${issue}</h3>

            <p><b>User:</b> ${name}</p>

            <p><b>Location:</b> ${location}</p>

            <p><b>Description:</b> ${description}</p>

            <p><b>AI Category:</b> ${category}</p>

            <p class="${severityClass}">
                <b>Severity:</b> ${severity}
            </p>

            <p><b>Reported:</b> ${reportTime}</p>

        </div>
    `;

    document.getElementById("complaints").innerHTML += complaintCard;

    localStorage.setItem(
        "complaints",
        document.getElementById("complaints").innerHTML
    );

    document.getElementById("name").value = "";
    document.getElementById("location").value = "";
    document.getElementById("issue").value = "";
    document.getElementById("description").value = "";
}